using System.ComponentModel.DataAnnotations;

namespace Authentication.Service.Dtos.Responses
{
    public class PostRegistrationResponseDto : AbstractResponseDto
    {
        [Required]
        public string UserId { get; set; } = string.Empty;
    }
}
