using Application.Abstractions;

namespace Application.Features.Imports;

public sealed class GetImportTemplateHandler(ISpreadsheet spreadsheet)
{
    public byte[] Handle() => spreadsheet.Create(ImportColumns.Headers, ImportColumns.Example);
}
