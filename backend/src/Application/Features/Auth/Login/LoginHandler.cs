using Application.Abstractions;
using Application.Common;
using Application.Features.Users;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Auth.Login;

public sealed class LoginHandler(IAppDbContext db, IPasswordHasher passwordHasher, ITokenService tokenService)
{
    public async Task<LoginResponse> Handle(LoginRequest request, CancellationToken cancellationToken)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await db.Users.AsNoTracking().SingleOrDefaultAsync(u => u.Email == email, cancellationToken);

        if (user is null || !passwordHasher.Verify(user, request.Password))
        {
            throw new UnauthorizedException("Correo o contraseña incorrectos.");
        }

        var token = tokenService.Create(user);
        return new LoginResponse(token.Value, token.ExpiresAt, UserResponse.From(user));
    }
}
