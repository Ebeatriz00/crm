namespace Domain.Common;

internal static class Guard
{
    public static decimal Positive(decimal value, string name) =>
        value > 0 ? value : throw new DomainException($"{name} debe ser mayor que cero.");

    public static decimal NotNegative(decimal value, string name) =>
        value >= 0 ? value : throw new DomainException($"{name} no puede ser negativo.");

    public static string Required(string? value, string name) =>
        string.IsNullOrWhiteSpace(value) ? throw new DomainException($"{name} es obligatorio.") : value.Trim();
}
