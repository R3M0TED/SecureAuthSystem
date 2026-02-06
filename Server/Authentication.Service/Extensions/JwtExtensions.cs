using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace Authentication.Service.Extensions
{
    public static class JwtExtensions
    {
        public static IServiceCollection AddJwtAuthentication(this IServiceCollection services, IConfiguration configuration)
        {
            var configSection = configuration.GetSection("JWT");
            var config = configSection.Get<JwtConfiguration>()
                         ?? throw new Exception("Cannot setup JWT authentication as configuration is null.");

            if (string.IsNullOrWhiteSpace(config.Issuer))
                throw new ArgumentException("Issuer is not configured in JWT section.");
            if (string.IsNullOrWhiteSpace(config.SecretKey))
                throw new ArgumentException("SecretKey is not configured in JWT section.");
            if (string.IsNullOrWhiteSpace(config.Audience))
                throw new ArgumentException("Audience is not configured in JWT section.");
            if (config.ExpirationMinutes <= 0)
                throw new ArgumentException("ExpirationMinutes must be greater than 0 in JWT section.");

            services.Configure<JwtConfiguration>(configSection);

            services.AddAuthentication(options =>
            {
                options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
                options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
            })
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = config.Issuer,
                    ValidAudience = config.Audience,
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(config.SecretKey)),
                    ClockSkew = TimeSpan.Zero
                };
            });

            services.AddAuthorization();

            return services;
        }
    }
}
