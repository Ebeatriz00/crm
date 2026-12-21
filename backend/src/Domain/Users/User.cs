namespace Domain.Users;

public sealed class User
{
    private User()
    {
    }

    public User(string email, string fullName, Role role)
    {
        Id = Guid.CreateVersion7();
        Email = email.Trim().ToLowerInvariant();
        FullName = fullName.Trim();
        Role = role;
    }

    public Guid Id { get; private set; }
    public string Email { get; private set; } = string.Empty;
    public string FullName { get; private set; } = string.Empty;
    public Role Role { get; private set; }
    public string PasswordHash { get; private set; } = string.Empty;

    public void SetPasswordHash(string passwordHash) => PasswordHash = passwordHash;
}
