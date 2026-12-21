using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;

using Application.Features.Imports;
using Application.Features.Opportunities;

using ClosedXML.Excel;

namespace Api.Tests.Endpoints;

public sealed class ImportEndpointsTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    private static MultipartFormDataContent Workbook(params string[][] rows)
    {
        using var workbook = new XLWorkbook();
        var sheet = workbook.AddWorksheet("Datos");
        string[][] all = [ImportColumns.Headers, .. rows];
        for (var r = 0; r < all.Length; r++)
        {
            for (var c = 0; c < all[r].Length; c++)
            {
                sheet.Cell(r + 1, c + 1).SetValue(all[r][c]);
            }
        }

        using var stream = new MemoryStream();
        workbook.SaveAs(stream);
        var file = new ByteArrayContent(stream.ToArray());
        file.Headers.ContentType = new MediaTypeHeaderValue("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        return new MultipartFormDataContent { { file, "file", "oportunidades.xlsx" } };
    }

    [Fact]
    public async Task Template_is_a_valid_workbook_with_the_expected_headers()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");

        await using var template = await client.GetStreamAsync("/api/imports/template");
        using var workbook = new XLWorkbook(template);

        Assert.Equal(ImportColumns.Headers, workbook.Worksheet(1).Row(1).Cells(1, ImportColumns.Headers.Length).Select(c => c.GetString()));
    }

    [Fact]
    public async Task Invalid_rows_block_the_whole_import()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var content = Workbook(
            ["Importada Demo SAC", "20600000555", "Fila válida", "1000", "2027-01-15", ""],
            ["Importada Demo SAC", "123", "RUC inválido", "1000", "2027-01-15", ""],
            ["Importada Demo SAC", "20600000555", "Fila válida", "2000", "2027-01-15", ""],
            ["Importada Demo SAC", "20600000555", "Ajena", "2000", "2027-01-15", "diego@demo.com"]);

        var result = await (await client.PostAsync("/api/imports/opportunities?dryRun=false", content)).Content.ReadFromJsonAsync<ImportResult>();

        Assert.Equal(0, result!.Imported);
        Assert.Equal([3, 4, 5], result.Errors.Select(e => e.Row));
    }

    [Fact]
    public async Task Dry_run_validates_and_a_real_run_imports()
    {
        var manager = await factory.CreateAuthenticatedClientAsync("approver@demo.com");
        string[] row = ["Importada Dos Demo SAC", "20600000556", "Importada por gerente", "7500.5", "2027-04-30", "diego@demo.com"];

        var preview = await (await manager.PostAsync("/api/imports/opportunities", Workbook(row))).Content.ReadFromJsonAsync<ImportResult>();
        var imported = await (await manager.PostAsync("/api/imports/opportunities?dryRun=false", Workbook(row))).Content.ReadFromJsonAsync<ImportResult>();
        var list = await manager.GetFromJsonAsync<List<OpportunityResponse>>("/api/opportunities?search=importada por", Json.Options);

        Assert.Equal((1, 0), (preview!.Rows, preview.Imported));
        Assert.Equal(1, imported!.Imported);
        Assert.Equal(("Diego Flores", 7500.5m), (Assert.Single(list!).OwnerName, list![0].Amount));
    }

    [Fact]
    public async Task Rejects_files_that_are_not_workbooks()
    {
        var client = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var fake = new MultipartFormDataContent { { new ByteArrayContent("hola"u8.ToArray()), "file", "datos.xlsx" } };

        var response = await client.PostAsync("/api/imports/opportunities", fake);

        Assert.Equal(HttpStatusCode.UnprocessableEntity, response.StatusCode);
    }
}
