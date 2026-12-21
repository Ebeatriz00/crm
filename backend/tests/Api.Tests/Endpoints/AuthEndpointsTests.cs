using System.Net;
using System.Net.Http.Json;

using Application.Features.Auth.Login;

using Infrastructure.Persistence;

namespace Api.Tests.Endpoints;

public sealed class AuthEndpointsTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    private readonly HttpClient client = factory.CreateClient();

    [Fact]
    public async Task Login_with_valid_credentials_returns_token()
    {
        var response = await client.PostAsJsonAsync("/api/auth/login", new LoginRequest("ADMIN@demo.com", DatabaseInitializer.DemoPassword));

        response.EnsureSuccessStatusCode();
        var body = await response.Content.ReadFromJsonAsync<LoginResponse>();
        Assert.False(string.IsNullOrWhiteSpace(body!.AccessToken));
        Assert.Equal("Admin", body.User.Role);
    }

    [Fact]
    public async Task Login_with_wrong_password_returns_unauthorized()
    {
        var response = await client.PostAsJsonAsync("/api/auth/login", new LoginRequest("admin@demo.com", "wrong"));

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task Login_with_invalid_email_returns_bad_request()
    {
        var response = await client.PostAsJsonAsync("/api/auth/login", new LoginRequest("not-an-email", "x"));

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }
}
