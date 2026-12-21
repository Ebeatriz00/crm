using Application.Features.Users;

namespace Application.Features.Auth.Login;

public sealed record LoginRequest(string Email, string Password);

public sealed record LoginResponse(string AccessToken, DateTimeOffset ExpiresAt, UserResponse User);
