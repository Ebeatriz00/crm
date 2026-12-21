using Api.Common;

using Application.Features.Accounts;
using Application.Features.Dashboard;
using Application.Features.Opportunities.CloseOpportunity;
using Application.Features.Opportunities.CreateOpportunity;
using Application.Features.Opportunities.ListOpportunities;
using Application.Features.Opportunities.MoveOpportunity;
using Application.Features.Opportunities.UpdateOpportunity;

namespace Api.Endpoints;

internal static class OpportunityEndpoints
{
    public static IEndpointRouteBuilder MapOpportunityEndpoints(this IEndpointRouteBuilder app)
    {
        var api = app.MapGroup("/api").RequireAuthorization();
        api.MapGet("/accounts", (ListAccountsHandler handler, CancellationToken ct) => handler.Handle(ct)).WithTags("Accounts");
        api.MapGet("/dashboard", (GetDashboardHandler handler, CancellationToken ct) => handler.Handle(ct)).WithTags("Dashboard");

        var group = api.MapGroup("/opportunities").WithTags("Opportunities");

        group.MapGet("/", ([AsParameters] ListOpportunitiesQuery query, ListOpportunitiesHandler handler, CancellationToken ct) => handler.Handle(query, ct));

        group.MapPost("/", async (CreateOpportunityRequest request, CreateOpportunityHandler handler, CancellationToken ct) =>
            {
                var opportunity = await handler.Handle(request, ct);
                return TypedResults.Created($"/api/opportunities/{opportunity.Id}", opportunity);
            })
            .WithValidation<CreateOpportunityRequest>();

        group.MapPut("/{id:guid}", (Guid id, UpdateOpportunityRequest request, UpdateOpportunityHandler handler, CancellationToken ct) => handler.Handle(id, request, ct))
            .WithValidation<UpdateOpportunityRequest>()
            .ProducesProblem(StatusCodes.Status422UnprocessableEntity);

        group.MapPost("/{id:guid}/stage", (Guid id, MoveOpportunityRequest request, MoveOpportunityHandler handler, CancellationToken ct) => handler.Handle(id, request, ct))
            .WithValidation<MoveOpportunityRequest>()
            .ProducesProblem(StatusCodes.Status422UnprocessableEntity);

        group.MapPost("/{id:guid}/close", (Guid id, CloseOpportunityRequest request, CloseOpportunityHandler handler, CancellationToken ct) => handler.Handle(id, request, ct))
            .WithValidation<CloseOpportunityRequest>()
            .ProducesProblem(StatusCodes.Status422UnprocessableEntity);

        return app;
    }
}
