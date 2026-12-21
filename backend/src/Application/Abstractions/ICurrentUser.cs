using Domain.Users;

namespace Application.Abstractions;

public interface ICurrentUser
{
    Guid Id { get; }
    Role Role { get; }
}
