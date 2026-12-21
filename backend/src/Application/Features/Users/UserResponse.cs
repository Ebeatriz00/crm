using Domain.Users;

namespace Application.Features.Users;

public sealed record UserResponse(Guid Id, string Email, string FullName, string Role)
{
    public static UserResponse From(User user) => new(user.Id, user.Email, user.FullName, user.Role.ToString());
}
