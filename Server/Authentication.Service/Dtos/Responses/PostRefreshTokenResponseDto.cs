using System.ComponentModel.DataAnnotations;

namespace Authentication.Service.Dtos.Responses
{
    public class PostRefreshTokenResponseDto : AbstractResponseDto
    {
        [Required]
        public string UserId { get; set; } = string.Empty;

        [Required]
        public Guid SessionId { get; set; }

        [Required]
        public string AccessToken { get; set; } = string.Empty;

        [Required]
        public long AccessExpiresAt { get; set; }

        [Required]
        public long RefreshExpiresAt { get; set; }
    }
}
