namespace Domain.Common;

internal static class Guard
{
    public static decimal Positive(decimal value, string name) =>
        value > 0 ? value : throw new DomainException($"{name} must be greater than zero.");

    public static decimal NotNegative(decimal value, string name) =>
        value >= 0 ? value : throw new DomainException($"{name} cannot be negative.");

    public static string Required(string? value, string name) =>
        string.IsNullOrWhiteSpace(value) ? throw new DomainException($"{name} is required.") : value.Trim();
}
