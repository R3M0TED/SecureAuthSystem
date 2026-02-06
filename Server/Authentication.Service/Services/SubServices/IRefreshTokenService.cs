using Authentication.Service.Models;

namespace Authentication.Service.Services.SubServices
{
    public interface IRefreshTokenService
    {
        public Task<(RefreshToken Token, long ExpiresAt)> CreateRefreshTokenAsync(string userId, int expiryTimeMinutes, int tokenSize);
        public Task<(RefreshToken Token, long ExpiresAt)> RefreshExistingTokenAsync(Guid sessionId, int expiryTimeMinutes, int tokenSize);

    }
}
