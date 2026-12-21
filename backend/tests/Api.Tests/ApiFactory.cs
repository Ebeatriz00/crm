using System.Net.Http.Headers;
using System.Net.Http.Json;

using Application.Features.Auth.Login;

using Infrastructure.Persistence;

using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

using Npgsql;

namespace Api.Tests;

public sealed class ApiFactory : WebApplicationFactory<Program>, IAsyncLifetime
{
    private readonly string connectionString = new NpgsqlConnectionStringBuilder(BaseConnectionString())
    {
        Database = $"crm_tests_{Guid.NewGuid():N}"
    }.ConnectionString;

    private static string BaseConnectionString() =>
        Environment.GetEnvironmentVariable("TEST_DATABASE")
        ?? new ConfigurationBuilder().AddUserSecrets<Program>(optional: true).Build().GetConnectionString("Database")
        ?? "Host=localhost;Username=postgres;Password=postgres";

    public async Task<HttpClient> CreateAuthenticatedClientAsync(string email)
    {
        var client = CreateClient();
        var response = await client.PostAsJsonAsync("/api/auth/login", new LoginRequest(email, DatabaseInitializer.DemoPassword));
        var login = await response.Content.ReadFromJsonAsync<LoginResponse>();
        client.DefaultRequestHeaders.Authorization = new AuthenticationHeaderValue("Bearer", login!.AccessToken);
        return client;
    }

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        builder.UseSetting("ConnectionStrings:Database", connectionString);
        builder.UseSetting("Jwt:Key", "testing-only-key-0123456789-0123456789");
    }

    public Task InitializeAsync() => Task.CompletedTask;

    async Task IAsyncLifetime.DisposeAsync()
    {
        await using (var scope = Services.CreateAsyncScope())
        {
            await scope.ServiceProvider.GetRequiredService<AppDbContext>().Database.EnsureDeletedAsync();
        }

        await DisposeAsync();
    }
}
