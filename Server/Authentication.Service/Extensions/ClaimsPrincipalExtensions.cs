using System.Security.Claims;
using Authentication.Service.Exceptions;

namespace Authentication.Service.Extensions
{
    public static class ClaimsPrincipalExtensions
    {
        public static Guid GetUserId(this ClaimsPrincipal user)
        {
            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null)
                throw new MissingUserGuidException("User ID claim is missing in the token.");

            return Guid.Parse(userId);
        }

        public static string? GetUsername(this ClaimsPrincipal user)
        {
            return user.FindFirstValue(ClaimTypes.Name);
        }
    }
}
