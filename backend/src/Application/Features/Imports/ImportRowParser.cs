using System.Globalization;
using System.Text.RegularExpressions;

using Application.Features.Accounts;

namespace Application.Features.Imports;

public sealed record ImportError(int Row, string Column, string Message);

public sealed record ParsedRow(int Row, string AccountName, string TaxId, string Title, decimal Amount, DateOnly ExpectedClose, string? OwnerEmail);

public static partial class ImportRowParser
{
    private static readonly string[] DateFormats = ["yyyy-MM-dd", "dd/MM/yyyy", "d/M/yyyy"];

    public static ParsedRow? Parse(int row, IReadOnlyList<string> cells, List<ImportError> errors)
    {
        string Cell(int index) => index < cells.Count ? cells[index].Trim() : string.Empty;
        var before = errors.Count;
        void Fail(int column, string message) => errors.Add(new ImportError(row, ImportColumns.Headers[column], message));

        var accountName = Cell(0);
        var taxId = Cell(1);
        var title = Cell(2);
        var owner = Cell(5);

        if (accountName.Length is 0 or > 200)
        {
            Fail(0, "Obligatorio, máximo 200 caracteres.");
        }

        if (!TaxId().IsMatch(taxId))
        {
            Fail(1, "Debe tener 11 dígitos.");
        }

        if (title.Length is 0 or > 150)
        {
            Fail(2, "Obligatorio, máximo 150 caracteres.");
        }

        if (!decimal.TryParse(Cell(3), NumberStyles.Number, CultureInfo.InvariantCulture, out var amount) || amount < 0 || decimal.Round(amount, 2) != amount)
        {
            Fail(3, "Debe ser un número no negativo con máximo 2 decimales.");
        }

        if (!DateOnly.TryParseExact(Cell(4), DateFormats, CultureInfo.InvariantCulture, DateTimeStyles.None, out var expectedClose))
        {
            Fail(4, "Usa el formato aaaa-mm-dd o dd/mm/aaaa.");
        }

        return errors.Count == before
            ? new ParsedRow(row, accountName, taxId, title, amount, expectedClose, owner.Length == 0 ? null : owner.ToLowerInvariant())
            : null;
    }

    [GeneratedRegex(AccountResolver.TaxIdPattern)]
    private static partial Regex TaxId();
}
