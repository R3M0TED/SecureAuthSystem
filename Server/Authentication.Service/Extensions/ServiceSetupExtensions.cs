using Microsoft.AspNetCore.Identity;
using Authentication.Service.Configuration;
using Authentication.Service.Services;
using Authentication.Service.Services.SubServices;
using Authentication.Service.Extensions;

namespace Authentication.Service.Extensions
{
    public static class ServiceSetupExtensions
    {
        public static IServiceCollection SetupService(this IServiceCollection services, IConfiguration configuration)
        {
            var config = configuration.GetSection("AUTHSERVICE").Get<ServiceConfiguration>()
                         ?? throw new ArgumentException("AUTHSERVICE section is missing in configuration.");

            if (config.RefreshExpiryMinutes <= 0)
                throw new ArgumentException("RefreshExpiryMinutes must be greater than 0 in AUTHSERVICE section.");
            if (config.RefreshTokenSize <= 0)
                throw new ArgumentException("RefreshTokenSize must be greater than 0 in AUTHSERVICE section.");
            if (config.AuthExpiryMinutes <= 0)
                throw new ArgumentException("AuthExpiryMinutes must be greater than 0 in AUTHSERVICE section.");

            services.Configure<ServiceConfiguration>(configuration.GetSection("AUTHSERVICE"));

            services.AddConfiguredDbContext<ServiceDbContext>(configuration);

            services.AddIdentity<IdentityUser, IdentityRole>(options =>
            {
                options.User.RequireUniqueEmail = true;
            })
            .AddEntityFrameworkStores<ServiceDbContext>()
             .AddDefaultTokenProviders();


            services.AddJwtAuthentication(configuration);

            services.AddScoped<IAuthService, AuthService>();
            services.AddScoped<IRefreshTokenService, RefreshTokenService>();
            services.AddScoped<IAccessTokenService, AccessTokenService>();

            return services;
        }
    }
}
