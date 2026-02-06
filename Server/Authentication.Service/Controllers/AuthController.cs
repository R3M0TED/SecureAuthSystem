using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Authentication.Service.Services;
using Authentication.Service;
using Authentication.Service.Dtos.Requests;

namespace Authentication.Service.Controllers
{
    [ApiController]
    [Route("auth")]
    public class AuthController(IAuthService authService) : ServiceBaseController
    {
        private readonly IAuthService _authService = authService;

        [HttpPost("register")]
        public async Task<IActionResult> Register(PostRegistrationRequestDto request)
        {
            return await HandleAsync(() => _authService.RegisterAsync(request));
        }


        [HttpPost("login")]
        public async Task<IActionResult> Authenticate(PostAuthenticationRequestDto request)
        {
            return await HandleAsync(() => _authService.AuthenticateAsync(request));
        }

        [HttpPost("refresh")]
        public async Task<IActionResult> RefreshToken(PostRefreshTokenRequestDto request)
        {
            return await HandleAsync(() => _authService.RefreshTokenAsync(request));
        }


        [HttpGet("exists/username")]
        public async Task<IActionResult> UsernameExists(string username)
        {
            return await HandleAsync(() => _authService.DoesUsernameExistAsync(username));
        }

        [HttpGet("exists/email")]
        public async Task<IActionResult> EmailExists(string email)
        {
            return await HandleAsync(() => _authService.DoesEmailExistAsync(email));
        }
    }
}
