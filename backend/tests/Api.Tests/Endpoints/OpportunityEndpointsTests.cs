using System.Net;
using System.Net.Http.Json;

using Application.Features.Dashboard;
using Application.Features.Opportunities;
using Application.Features.Opportunities.CloseOpportunity;
using Application.Features.Opportunities.CreateOpportunity;
using Application.Features.Opportunities.MoveOpportunity;

using Domain.Opportunities;

namespace Api.Tests.Endpoints;

public sealed class OpportunityEndpointsTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    private static CreateOpportunityRequest NewOpportunity(string title, decimal amount = 25_000m) =>
        new("Cliente Prueba Demo SAC", "20600000999", title, amount, new DateOnly(2027, 3, 31));

    private static async Task<OpportunityResponse> Create(HttpClient client, string title, decimal amount = 25_000m) =>
        (await (await client.PostAsJsonAsync("/api/opportunities", NewOpportunity(title, amount), Json.Options)).Content.ReadFromJsonAsync<OpportunityResponse>(Json.Options))!;

    [Fact]
    public async Task Seller_moves_an_opportunity_through_the_pipeline_and_wins_it()
    {
        var seller = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var created = await Create(seller, "Pipeline completo");

        var early = await seller.PostAsJsonAsync($"/api/opportunities/{created.Id}/close", new CloseOpportunityRequest(true, null));
        await seller.PostAsJsonAsync($"/api/opportunities/{created.Id}/stage", new MoveOpportunityRequest(Stage.Proposal), Json.Options);
        var won = await seller.PostAsJsonAsync($"/api/opportunities/{created.Id}/close", new CloseOpportunityRequest(true, null));
        var body = await won.Content.ReadFromJsonAsync<OpportunityResponse>(Json.Options);

        Assert.Equal(("OPP-", Stage.Prospecting, 10), (created.Code[..4], created.Stage, created.Probability));
        Assert.Equal(HttpStatusCode.UnprocessableEntity, early.StatusCode);
        Assert.Equal((Stage.Won, 100), (body!.Stage, body.Probability));
    }

    [Fact]
    public async Task Sellers_only_see_and_touch_their_own_opportunities()
    {
        var lucia = await factory.CreateAuthenticatedClientAsync("user@demo.com");
        var diego = await factory.CreateAuthenticatedClientAsync("diego@demo.com");
        var manager = await factory.CreateAuthenticatedClientAsync("approver@demo.com");
        var created = await Create(lucia, "Solo de Lucía");

        var diegoList = await diego.GetFromJsonAsync<List<OpportunityResponse>>("/api/opportunities", Json.Options);
        var managerList = await manager.GetFromJsonAsync<List<OpportunityResponse>>("/api/opportunities?search=solo de", Json.Options);
        var diegoMove = await diego.PostAsJsonAsync($"/api/opportunities/{created.Id}/stage", new MoveOpportunityRequest(Stage.Qualification), Json.Options);

        Assert.All(diegoList!, o => Assert.Equal("Diego Flores", o.OwnerName));
        Assert.Contains(managerList!, o => o.Id == created.Id);
        Assert.Equal(HttpStatusCode.NotFound, diegoMove.StatusCode);
    }

    [Fact]
    public async Task Losing_needs_a_reason_and_creating_reuses_the_account()
    {
        var seller = await factory.CreateAuthenticatedClientAsync("diego@demo.com");
        var first = await Create(seller, "Primera");
        var second = await Create(seller, "Segunda");

        var noReason = await seller.PostAsJsonAsync($"/api/opportunities/{first.Id}/close", new CloseOpportunityRequest(false, null));
        var invalid = await seller.PostAsJsonAsync("/api/opportunities", NewOpportunity("RUC malo") with { AccountTaxId = "123" }, Json.Options);

        Assert.Equal(HttpStatusCode.BadRequest, noReason.StatusCode);
        Assert.Equal(HttpStatusCode.BadRequest, invalid.StatusCode);
        Assert.Equal(first.AccountName, second.AccountName);
    }

    [Fact]
    public async Task Dashboard_summarizes_the_open_pipeline()
    {
        var manager = await factory.CreateAuthenticatedClientAsync("approver@demo.com");

        var dashboard = await manager.GetFromJsonAsync<DashboardResponse>("/api/dashboard", Json.Options);

        Assert.Equal(4, dashboard!.Stages.Count);
        Assert.Equal(6, dashboard.Months.Count);
        Assert.Equal(dashboard.OpenPipeline, dashboard.Stages.Sum(s => s.Amount));
        Assert.True(dashboard.WeightedForecast < dashboard.OpenPipeline);
    }
}
