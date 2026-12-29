using Application.Abstractions;
using Application.Features.Accounts;

using Domain.Common;
using Domain.Opportunities;
using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Imports;

public sealed record ImportResult(int Rows, int Imported, IReadOnlyList<ImportError> Errors);

public sealed class ImportOpportunitiesHandler(IAppDbContext db, ISpreadsheet spreadsheet, ICurrentUser currentUser, TimeProvider timeProvider)
{
    private const int FirstDataRow = 2;

    public async Task<ImportResult> Handle(Stream content, bool dryRun, CancellationToken cancellationToken)
    {
        var sheet = spreadsheet.Read(content);
        if (sheet.Count == 0 || !sheet[0].Select(h => h.Trim()).Take(ImportColumns.Headers.Length).SequenceEqual(ImportColumns.Headers, StringComparer.OrdinalIgnoreCase))
        {
            throw new DomainException($"La primera fila debe tener las columnas: {string.Join(", ", ImportColumns.Headers)}.");
        }

        var dataRows = sheet.Skip(1)
            .Select((cells, index) => (Row: index + FirstDataRow, Cells: cells))
            .Where(r => r.Cells.Any(c => !string.IsNullOrWhiteSpace(c)))
            .ToList();
        if (dataRows.Count is 0 or > ImportColumns.MaxRows)
        {
            throw new DomainException($"El archivo debe tener entre 1 y {ImportColumns.MaxRows} filas.");
        }

        var errors = new List<ImportError>();
        var parsed = dataRows.Select(r => ImportRowParser.Parse(r.Row, r.Cells, errors)).OfType<ParsedRow>().ToList();
        var owners = await ResolveOwnersAsync(parsed, errors, cancellationToken);
        ReportDuplicates(parsed, errors);

        if (errors.Count > 0 || dryRun)
        {
            return new ImportResult(dataRows.Count, 0, [.. errors.OrderBy(e => e.Row)]);
        }

        var accounts = await db.ResolveAccountsAsync(parsed.Select(r => (r.AccountName, r.TaxId)), cancellationToken);
        var now = timeProvider.GetUtcNow();
        db.Opportunities.AddRange(parsed.Select(r =>
            new Opportunity(accounts[r.TaxId].Id, owners[r.Row], r.Title, r.Amount, r.ExpectedClose, now)));
        await db.SaveChangesAsync(cancellationToken);

        return new ImportResult(dataRows.Count, parsed.Count, []);
    }

    private async Task<Dictionary<int, Guid>> ResolveOwnersAsync(List<ParsedRow> rows, List<ImportError> errors, CancellationToken cancellationToken)
    {
        var emails = rows.Select(r => r.OwnerEmail).OfType<string>().Distinct().ToList();
        var users = await db.Users.Where(u => emails.Contains(u.Email)).ToDictionaryAsync(u => u.Email, u => u.Id, cancellationToken);
        var canAssign = currentUser.Role.SeesAllOpportunities();
        var owners = new Dictionary<int, Guid>();

        foreach (var row in rows)
        {
            var ownerId = row.OwnerEmail is null ? currentUser.Id : users.GetValueOrDefault(row.OwnerEmail);
            if (ownerId == Guid.Empty)
            {
                errors.Add(new ImportError(row.Row, ImportColumns.Headers[5], $"No existe un usuario con el correo {row.OwnerEmail}."));
            }
            else if (ownerId != currentUser.Id && !canAssign)
            {
                errors.Add(new ImportError(row.Row, ImportColumns.Headers[5], "Solo puedes importar tus propias oportunidades."));
            }
            else
            {
                owners[row.Row] = ownerId;
            }
        }

        return owners;
    }

    private static void ReportDuplicates(IEnumerable<ParsedRow> rows, List<ImportError> errors)
    {
        var duplicates = rows
            .GroupBy(r => (r.TaxId, Title: r.Title.ToLowerInvariant()))
            .SelectMany(g => g.Skip(1))
            .Select(r => new ImportError(r.Row, ImportColumns.Headers[2], "Repetida en el archivo para el mismo RUC."));
        errors.AddRange(duplicates);
    }
}
