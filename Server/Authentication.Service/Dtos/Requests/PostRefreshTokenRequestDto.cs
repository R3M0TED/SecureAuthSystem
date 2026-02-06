using System.ComponentModel.DataAnnotations;

namespace Authentication.Service.Dtos.Requests
{
    public class PostRefreshTokenRequestDto
    {
        [Required]
        public Guid SessionId { get; set; }
    }
}
