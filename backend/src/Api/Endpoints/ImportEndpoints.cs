using Application.Features.Imports;

namespace Api.Endpoints;

internal static class ImportEndpoints
{
    private const long MaxFileBytes = 2 * 1024 * 1024;
    private const string InvalidFile = "Sube un archivo .xlsx de hasta 2 MB.";
    private const string XlsxContentType = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

    public static IEndpointRouteBuilder MapImportEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/api/imports").WithTags("Imports").RequireAuthorization();

        group.MapGet("/template", (GetImportTemplateHandler handler) =>
            TypedResults.File(handler.Handle(), XlsxContentType, "plantilla-oportunidades.xlsx"));

        group.MapPost("/opportunities", async Task<IResult> (IFormFile file, bool? dryRun, ImportOpportunitiesHandler handler, CancellationToken ct) =>
            {
                if (file.Length is 0 or > MaxFileBytes || !file.FileName.EndsWith(".xlsx", StringComparison.OrdinalIgnoreCase))
                {
                    return TypedResults.ValidationProblem(new Dictionary<string, string[]> { ["file"] = [InvalidFile] }, title: InvalidFile);
                }

                await using var content = file.OpenReadStream();
                return TypedResults.Ok(await handler.Handle(content, dryRun ?? true, ct));
            })
            .DisableAntiforgery()
            .ProducesProblem(StatusCodes.Status422UnprocessableEntity);

        return app;
    }
}
