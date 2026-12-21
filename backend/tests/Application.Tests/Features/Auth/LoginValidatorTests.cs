using Application.Features.Auth.Login;

namespace Application.Tests.Features.Auth;

public sealed class LoginValidatorTests
{
    private readonly LoginValidator validator = new();

    [Fact]
    public void Accepts_valid_request() =>
        Assert.True(validator.Validate(new LoginRequest("user@demo.com", "secret")).IsValid);

    [Theory]
    [InlineData("", "secret", "Email")]
    [InlineData("not-an-email", "secret", "Email")]
    [InlineData("user@demo.com", "", "Password")]
    public void Rejects_invalid_request(string email, string password, string property)
    {
        var result = validator.Validate(new LoginRequest(email, password));

        Assert.Contains(result.Errors, e => e.PropertyName == property);
    }
}
