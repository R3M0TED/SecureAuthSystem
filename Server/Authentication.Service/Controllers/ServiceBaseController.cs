using Microsoft.AspNetCore.Mvc;
using Authentication.Service.Exceptions;

namespace Authentication.Service
{
    public class ServiceBaseController : ControllerBase
    {
        protected async Task<IActionResult> HandleAsync<T>(Func<Task<T>> action)
        {
            try
            {
                var result = await action();
                return Ok(result);
            }
            catch (UserAlreadyExistsException ex)
            {
                return Conflict(new { message = ex.Message });
            }
            catch (AuthenticationFailedException ex)
            {
                return Unauthorized(new { message = ex.Message });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
    }
}
