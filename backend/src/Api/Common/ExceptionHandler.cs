using Application.Common;

using Domain.Common;

using Microsoft.AspNetCore.Diagnostics;
using Microsoft.EntityFrameworkCore;

namespace Api.Common;

internal sealed class ExceptionHandler(IProblemDetailsService problemDetails, ILogger<ExceptionHandler> logger) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
    {
        var (status, title, detail) = exception switch
        {
            NotFoundException => (StatusCodes.Status404NotFound, "No encontrado", exception.Message),
            UnauthorizedException => (StatusCodes.Status401Unauthorized, "No autorizado", exception.Message),
            ConflictException => (StatusCodes.Status409Conflict, "Conflicto", exception.Message),
            DbUpdateConcurrencyException => (StatusCodes.Status409Conflict, "Conflicto", "Otra persona modificó el registro. Recarga e inténtalo de nuevo."),
            DomainException => (StatusCodes.Status422UnprocessableEntity, "Regla de negocio incumplida", exception.Message),
            _ => (StatusCodes.Status500InternalServerError, "Error inesperado", null)
        };

        if (status == StatusCodes.Status500InternalServerError)
        {
            logger.LogError(exception, "Unhandled exception on {Path}", httpContext.Request.Path);
        }

        httpContext.Response.StatusCode = status;
        return await problemDetails.TryWriteAsync(new ProblemDetailsContext
        {
            HttpContext = httpContext,
            Exception = exception,
            ProblemDetails = { Status = status, Title = title, Detail = detail }
        });
    }
}
