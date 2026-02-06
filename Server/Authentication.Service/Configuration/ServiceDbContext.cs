using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Authentication.Service.Models;

namespace Authentication.Service.Configuration
{
    public class ServiceDbContext(DbContextOptions<ServiceDbContext> options) : IdentityDbContext<IdentityUser>(options)
    {
        public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

        protected override void OnModelCreating(ModelBuilder builder)
        {

            base.OnModelCreating(builder);
            builder.HasDefaultSchema("authorization_service");

            builder.Entity<IdentityUser>()
                   .HasIndex(u => u.NormalizedEmail)
                   .IsUnique();
        }
    }
}
