using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Authentication.Service.Configuration;
using Authentication.Service.Services.SubServices;
using Authentication.Service.Dtos.Requests;
using Authentication.Service.Dtos.Responses;
using Authentication.Service.Exceptions;

namespace Authentication.Service.Services
{
    internal class AuthService(
        UserManager<IdentityUser> userManager,
        IRefreshTokenService refreshTokenService,
        IAccessTokenService accessTokenService,
        IOptions<ServiceConfiguration> serviceConfig
    ) : IAuthService
    {
        private readonly UserManager<IdentityUser> _userManager = userManager;
        private readonly IRefreshTokenService _refreshTokenService = refreshTokenService;
        private readonly IAccessTokenService _accessTokenService = accessTokenService;

        private readonly ServiceConfiguration _serviceConfig = serviceConfig.Value;

        public async Task<PostAuthenticationResponseDto> AuthenticateAsync(PostAuthenticationRequestDto request)
        {
            var user = await _userManager.FindByNameAsync(request.Username)
             ?? throw new AuthenticationFailedException("Invalid Credentials");

            var passwordValid = await _userManager.CheckPasswordAsync(user, request.Password);
            if (!passwordValid)
                throw new AuthenticationFailedException("Invalid Credentials");

            var (refreshToken, refreshExpiresAt) = await _refreshTokenService.CreateRefreshTokenAsync(
                user.Id,
                _serviceConfig.RefreshExpiryMinutes,
                _serviceConfig.RefreshTokenSize
                );

            var (accessToken, accessExpiresAt) = _accessTokenService.GenerateAccessToken(
                user,
                _serviceConfig.AuthExpiryMinutes
                );


            return new PostAuthenticationResponseDto
            {
                UserId = refreshToken.UserId,
                SessionId  = refreshToken.SessionId,
                AccessToken = accessToken,
                AccessExpiresAt = accessExpiresAt,
                RefreshExpiresAt = refreshExpiresAt,
                Message = "Successfully authorized user"
            };
        }


        public async Task<PostRefreshTokenResponseDto> RefreshTokenAsync(PostRefreshTokenRequestDto request)
        {
            var (refreshToken, refreshExpiresAt) = await _refreshTokenService.RefreshExistingTokenAsync(
                request.SessionId,
                _serviceConfig.RefreshExpiryMinutes,
                _serviceConfig.RefreshTokenSize);

            var user = await _userManager.FindByIdAsync(refreshToken.UserId)
                       ?? throw new AuthenticationFailedException("User not found.");

            var (accessToken, accessExpiresAt) = _accessTokenService.GenerateAccessToken(user, _serviceConfig.AuthExpiryMinutes);

            return new PostRefreshTokenResponseDto
            {
                UserId = refreshToken.UserId,
                SessionId = refreshToken.SessionId,
                AccessToken = accessToken,
                AccessExpiresAt = accessExpiresAt,
                RefreshExpiresAt = refreshExpiresAt,
                Message = "Successfully authorized user"
            };
        }

        public async Task<PostRegistrationResponseDto> RegisterAsync(PostRegistrationRequestDto request)
        {
            var normalizedUsername = _userManager.NormalizeName(request.Username);
            var normalizedEmail = _userManager.NormalizeEmail(request.Email);

            var existingUser = await _userManager.Users
                .FirstOrDefaultAsync(u => u.NormalizedUserName == normalizedUsername || u.NormalizedEmail == normalizedEmail);

            if (existingUser != null)
                throw new UserAlreadyExistsException("User already exists");

            var user = new IdentityUser
            {
                UserName = request.Username,
                Email = request.Email
            };

            var result = await _userManager.CreateAsync(user, request.Password);
            if (!result.Succeeded)
                throw new RegistrationFailedException(string.Join("; ", result.Errors.Select(e => e.Description)));

            return new PostRegistrationResponseDto
            {
                UserId = user.Id,
                Message = "Successfully registered user"
            };
        }

        public async Task<GetUserExistsResponseDto> DoesUsernameExistAsync(string username)
        {
            var exists = await _userManager.FindByNameAsync(username) != null;
            return new GetUserExistsResponseDto
            {
                Exists = exists,
                Message = exists ? "User already exists" : "User does not exist"
            };
        }

        public async Task<GetUserExistsResponseDto> DoesEmailExistAsync(string email)
        {
            var exists = await _userManager.FindByEmailAsync(email) != null;
            return new GetUserExistsResponseDto
            {
                Exists = exists,
                Message = exists ? "User already exists" : "User does not exist"
            };
        }
    }
}