using Microsoft.AspNetCore.Identity;

namespace Authentication.Service.Services.SubServices
{
    public interface IAccessTokenService
    {
        public (string Token, long ExpiresAt) GenerateAccessToken(IdentityUser user, int expiryTimeMinutes);
    }
}
