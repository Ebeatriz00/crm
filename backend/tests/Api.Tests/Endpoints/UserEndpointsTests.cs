using System.Net;
using System.Net.Http.Json;

using Application.Features.Users;

namespace Api.Tests.Endpoints;

public sealed class UserEndpointsTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    [Fact]
    public async Task Me_without_token_returns_unauthorized()
    {
        var response = await factory.CreateClient().GetAsync(new Uri("/api/users/me", UriKind.Relative));

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task Me_with_token_returns_current_user()
    {
        var client = await factory.CreateAuthenticatedClientAsync("approver@demo.com");

        var user = await client.GetFromJsonAsync<UserResponse>(new Uri("/api/users/me", UriKind.Relative));

        Assert.Equal("approver@demo.com", user!.Email);
    }
}
