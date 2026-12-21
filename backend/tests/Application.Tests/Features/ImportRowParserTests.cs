using Application.Features.Imports;

namespace Application.Tests.Features;

public sealed class ImportRowParserTests
{
    private static readonly string[] Valid = ["Comercial Andina Demo SAC", "20600000123", "Soporte anual", "18,500.50", "28/02/2027", "USER@demo.com"];

    [Fact]
    public void Parses_a_valid_row()
    {
        var errors = new List<ImportError>();

        var row = ImportRowParser.Parse(2, Valid, errors);

        Assert.Empty(errors);
        Assert.Equal(new ParsedRow(2, "Comercial Andina Demo SAC", "20600000123", "Soporte anual", 18_500.50m, new DateOnly(2027, 2, 28), "user@demo.com"), row);
    }

    [Theory]
    [InlineData(1, "2060000012", "RUC")]
    [InlineData(3, "-5", "Monto")]
    [InlineData(3, "10.555", "Monto")]
    [InlineData(4, "28-02-2027", "Cierre estimado")]
    [InlineData(2, "", "Oportunidad")]
    public void Reports_the_invalid_column(int index, string value, string column)
    {
        var cells = Valid.ToArray();
        cells[index] = value;
        var errors = new List<ImportError>();

        var row = ImportRowParser.Parse(7, cells, errors);

        Assert.Null(row);
        Assert.Equal(new ImportError(7, column, errors[0].Message), Assert.Single(errors));
    }

    [Fact]
    public void Missing_owner_means_the_current_user()
    {
        var row = ImportRowParser.Parse(2, Valid[..5], []);

        Assert.Null(row!.OwnerEmail);
    }
}
