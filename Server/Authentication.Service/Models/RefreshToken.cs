using System.ComponentModel.DataAnnotations;

namespace Authentication.Service.Models
{
    public class RefreshToken
    {
        [Required]
        public int Id { get; set; }

        [Required]
        public Guid SessionId { get; set; }

        [Required]
        public string UserId { get; set; } = string.Empty;

        [Required]
        public string HashedToken { get; set; } = string.Empty;

        [Required]
        public DateTime ExpiresAt { get; set; }

        [Required]
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public bool IsExpired => DateTime.UtcNow >= ExpiresAt;

        public bool IsRevoked => RevokedAt != null;

        public DateTime? RevokedAt { get; set; }

        public RefreshToken? ReplacedBy { get; set; }

    }
}
