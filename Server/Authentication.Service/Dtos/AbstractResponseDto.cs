using System.ComponentModel.DataAnnotations;

namespace Authentication.Service.Dtos
{
    public class AbstractResponseDto
    {
        [Required]
        public string Message { get; set; } = string.Empty;
    }
}
