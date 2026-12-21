using Domain.Users;

namespace Infrastructure.Persistence.Seed;

internal static class DemoUsers
{
    public const string Password = "Demo123!";

    public static readonly (string Email, string FullName, Role Role)[] All =
    [
        ("admin@demo.com", "Ana Torres", Role.Admin),
        ("approver@demo.com", "Pedro Salas", Role.Approver),
        ("user@demo.com", "Lucía Ramos", Role.User),
        ("diego@demo.com", "Diego Flores", Role.User)
    ];
}
