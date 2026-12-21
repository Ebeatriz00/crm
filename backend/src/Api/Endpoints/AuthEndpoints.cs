using Api.Common;

using Application.Features.Auth.Login;

namespace Api.Endpoints;

internal static class AuthEndpoints
{
    public static IEndpointRouteBuilder MapAuthEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/auth").WithTags("Auth");

        group.MapPost("/login", (LoginRequest request, LoginHandler handler, CancellationToken ct) => handler.Handle(request, ct))
            .WithValidation<LoginRequest>()
            .ProducesProblem(StatusCodes.Status401Unauthorized);

        return app;
    }
}
