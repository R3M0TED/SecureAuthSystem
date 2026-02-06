using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography;
using System.Text;
using Authentication.Service.Exceptions;
using Authentication.Service.Configuration;
using Authentication.Service.Models;

namespace Authentication.Service.Services.SubServices
{
    public class RefreshTokenService(ServiceDbContext dbContext) : IRefreshTokenService
    {
        private readonly ServiceDbContext _dbContext = dbContext;

        public async Task<(RefreshToken Token, long ExpiresAt)> CreateRefreshTokenAsync(string userId, int expiryTimeMinutes, int tokenSize)
        {

            var now = DateTime.UtcNow;

            var tokenEntity = new RefreshToken
            {
                UserId = userId,
                SessionId = Guid.NewGuid(),
                HashedToken = HashToken(GenerateToken(tokenSize)),
                ExpiresAt = now.AddMinutes(expiryTimeMinutes),
                CreatedAt = now
            };

            _dbContext.RefreshTokens.Add(tokenEntity);
            await _dbContext.SaveChangesAsync();
            var expiresAtUnixMs = new DateTimeOffset(tokenEntity.ExpiresAt).ToUnixTimeMilliseconds();

            return (tokenEntity, expiresAtUnixMs);
        }

        public async Task<(RefreshToken Token, long ExpiresAt)> RefreshExistingTokenAsync(Guid sessionId, int expiryTimeMinutes, int tokenSize)
        {
            var now = DateTime.UtcNow;
            var existingToken = await _dbContext.RefreshTokens
    .FirstOrDefaultAsync(r =>
        r.SessionId == sessionId &&
        r.RevokedAt == null &&
        r.ExpiresAt > now
    )
    ?? throw new AuthenticationFailedException("Could not refresh token.");
            if (existingToken.IsRevoked)
            {
                if (!existingToken.RevokedAt.HasValue || (now - existingToken.RevokedAt.Value).TotalSeconds > 5)
                {
                    throw new AuthenticationFailedException("Could not refresh token.");
                }
            }
            else if (existingToken.IsExpired)
            {
                throw new AuthenticationFailedException("Could not refresh token.");
            }

            var tokenEntity = new RefreshToken
            {
                UserId = existingToken.UserId,
                SessionId = existingToken.SessionId,
                HashedToken = HashToken(GenerateToken(tokenSize)),
                ExpiresAt = now.AddMinutes(expiryTimeMinutes),
                CreatedAt = now
            };

            _dbContext.RefreshTokens.Add(tokenEntity);

            existingToken.RevokedAt = now;
            existingToken.ReplacedBy = tokenEntity;

            await _dbContext.SaveChangesAsync();
            var expiresAtUnixMs = new DateTimeOffset(tokenEntity.ExpiresAt).ToUnixTimeMilliseconds();

            return (tokenEntity, expiresAtUnixMs);
        }

        private static string GenerateToken(int tokenSize)
        {
            var randomBytes = new byte[tokenSize];
            using var rng = RandomNumberGenerator.Create();
            rng.GetBytes(randomBytes);
            return Convert.ToBase64String(randomBytes);
        }

        private static string HashToken(string token)
        {
            var bytes = Encoding.UTF8.GetBytes(token);
            var hash = SHA256.HashData(bytes);
            return Convert.ToBase64String(hash);
        }
    }
}