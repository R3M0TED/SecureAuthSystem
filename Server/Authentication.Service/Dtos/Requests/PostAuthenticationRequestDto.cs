using System.ComponentModel.DataAnnotations;

namespace Authentication.Service.Dtos.Requests
{
    public class PostAuthenticationRequestDto
    {
        [Required]
        [MaxLength(35)]
        public string Username { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;

    }
}
