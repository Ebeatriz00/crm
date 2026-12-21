using Application.Features.Users.GetCurrentUser;

namespace Api.Endpoints;

internal static class UserEndpoints
{
    public static IEndpointRouteBuilder MapUserEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/users").WithTags("Users").RequireAuthorization();

        group.MapGet("/me", (GetCurrentUserHandler handler, CancellationToken ct) => handler.Handle(ct));

        return app;
    }
}
