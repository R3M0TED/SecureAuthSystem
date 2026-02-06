using System.ComponentModel.DataAnnotations;

namespace Authentication.Service.Dtos.Requests
{
    public class PostRegistrationRequestDto
    {
        [Required]
        [MaxLength(35)]
        public string Username { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;
    }
}
