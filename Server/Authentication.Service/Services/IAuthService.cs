using Authentication.Service.Dtos.Requests;
using Authentication.Service.Dtos.Responses;

namespace Authentication.Service.Services
{
    public interface IAuthService
    {
        public Task<PostRegistrationResponseDto> RegisterAsync(PostRegistrationRequestDto request);

        public Task<PostAuthenticationResponseDto> AuthenticateAsync(PostAuthenticationRequestDto request);
        public Task<PostRefreshTokenResponseDto> RefreshTokenAsync(PostRefreshTokenRequestDto request);

        public Task<GetUserExistsResponseDto> DoesUsernameExistAsync(string username);

        public Task<GetUserExistsResponseDto> DoesEmailExistAsync(string email);


    }
}
