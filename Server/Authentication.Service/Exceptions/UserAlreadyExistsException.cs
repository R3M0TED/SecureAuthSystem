namespace Authentication.Service.Exceptions
{
    public class UserAlreadyExistsException(string message) : Exception(message)
    {
    }
}
