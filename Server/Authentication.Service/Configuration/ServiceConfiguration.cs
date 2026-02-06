namespace Authentication.Service.Configuration
{
    public class ServiceConfiguration
    {
        public int RefreshExpiryMinutes { get; set; }
        public int RefreshTokenSize { get; set; }
        public int AuthExpiryMinutes { get; set; }
    }
}
