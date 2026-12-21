using System.Globalization;

using Application.Abstractions;

using ClosedXML.Excel;

using Domain.Common;

namespace Infrastructure.Spreadsheets;

internal sealed class ClosedXmlSpreadsheet : ISpreadsheet
{
    public IReadOnlyList<IReadOnlyList<string>> Read(Stream content)
    {
        using var workbook = Open(content);
        var sheet = workbook.Worksheets.First();
        var lastColumn = sheet.LastColumnUsed()?.ColumnNumber() ?? 0;

        return [.. sheet.RowsUsed().Select(row => (IReadOnlyList<string>)[.. Enumerable.Range(1, lastColumn).Select(c => Text(row.Cell(c)))])];
    }

    public byte[] Create(IReadOnlyList<string> headers, IReadOnlyList<string> example)
    {
        using var workbook = new XLWorkbook();
        var sheet = workbook.AddWorksheet("Oportunidades");

        for (var i = 0; i < headers.Count; i++)
        {
            sheet.Cell(1, i + 1).SetValue(headers[i]).Style.Font.SetBold();
            sheet.Cell(2, i + 1).SetValue(example[i]);
        }

        sheet.Columns().AdjustToContents();
        using var output = new MemoryStream();
        workbook.SaveAs(output);
        return output.ToArray();
    }

    private static XLWorkbook Open(Stream content)
    {
        try
        {
            return new XLWorkbook(content);
        }
        catch (Exception error) when (error is not OutOfMemoryException)
        {
            throw new DomainException("The file is not a valid .xlsx workbook.");
        }
    }

    private static string Text(IXLCell cell) => cell.DataType switch
    {
        XLDataType.DateTime => cell.GetDateTime().ToString("yyyy-MM-dd", CultureInfo.InvariantCulture),
        XLDataType.Number => cell.GetDouble().ToString(CultureInfo.InvariantCulture),
        _ => cell.GetFormattedString().Trim()
    };
}
