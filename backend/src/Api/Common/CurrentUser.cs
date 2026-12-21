using Application.Abstractions;

using Domain.Users;

using Infrastructure.Auth;

using Microsoft.IdentityModel.JsonWebTokens;

namespace Api.Common;

internal sealed class CurrentUser(IHttpContextAccessor accessor) : ICurrentUser
{
    private System.Security.Claims.ClaimsPrincipal Principal =>
        accessor.HttpContext?.User ?? throw new InvalidOperationException("No HTTP context.");

    public Guid Id => Guid.Parse(Principal.FindFirst(JwtRegisteredClaimNames.Sub)!.Value);

    public Role Role => Enum.Parse<Role>(Principal.FindFirst(JwtClaims.Role)!.Value);
}
