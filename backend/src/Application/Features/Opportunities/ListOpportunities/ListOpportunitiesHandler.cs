using Application.Abstractions;

using Domain.Opportunities;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Opportunities.ListOpportunities;

public sealed record ListOpportunitiesQuery(string? Search, bool IncludeClosed = false);

public sealed class ListOpportunitiesHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
{
    private static readonly TimeSpan ClosedWindow = TimeSpan.FromDays(30);

    public Task<List<OpportunityResponse>> Handle(ListOpportunitiesQuery query, CancellationToken cancellationToken)
    {
        var closedSince = timeProvider.GetUtcNow() - ClosedWindow;
        var opportunities = db.Opportunities.VisibleTo(currentUser)
            .Where(o => o.ClosedAt == null || (query.IncludeClosed && o.ClosedAt >= closedSince));

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var search = query.Search.Trim().ToLower();
            opportunities = opportunities.Where(o => o.Title.ToLower().Contains(search)
                || db.Accounts.Any(a => a.Id == o.AccountId && (a.Name.ToLower().Contains(search) || a.TaxId.Contains(search))));
        }

        return opportunities.OrderBy(o => o.ExpectedClose).ThenBy(o => o.Number).ToResponses(db).ToListAsync(cancellationToken);
    }
}
