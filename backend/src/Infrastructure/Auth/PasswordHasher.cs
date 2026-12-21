using Application.Abstractions;

using Domain.Users;

using Microsoft.AspNetCore.Identity;

namespace Infrastructure.Auth;

internal sealed class PasswordHasher : IPasswordHasher
{
    private readonly PasswordHasher<User> hasher = new();

    public string Hash(User user, string password) => hasher.HashPassword(user, password);

    public bool Verify(User user, string password) =>
        hasher.VerifyHashedPassword(user, user.PasswordHash, password) != PasswordVerificationResult.Failed;
}
