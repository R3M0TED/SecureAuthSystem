using Microsoft.EntityFrameworkCore;

namespace Authentication.Service.Extensions
{
    public static class DbContextExtensions
    {
        public static void AddConfiguredDbContext<TContext>(
            this IServiceCollection services,
            IConfiguration configuration)
            where TContext : DbContext
        {


            var configSection = configuration.GetSection("DB");
            var config = configSection.Get<DbConfiguration>()
                         ?? throw new Exception("Cannot setup JWT authentication as configuration is null.");

            if (string.IsNullOrWhiteSpace(config.DefaultConnection))
                throw new ArgumentException("DefaultConnection is not configured in DB section.");

            services.AddDbContext<TContext>(options =>
            {
                options.UseNpgsql(config.DefaultConnection);
            });
        }

        public static void MigrateDatabase<TContext>(
            this IServiceProvider services,
            int maxRetries = 10,
            TimeSpan? delay = null)
            where TContext : DbContext
        {
            delay ??= TimeSpan.FromSeconds(2);

            using var scope = services.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<TContext>();

            for (var i = 0; i < maxRetries; i++)
            {
                try
                {
                    db.Database.Migrate();
                    break;
                }
                catch
                {
                    if (i == maxRetries - 1) throw;
                    Thread.Sleep(delay.Value);
                }
            }
        }
    }
}
