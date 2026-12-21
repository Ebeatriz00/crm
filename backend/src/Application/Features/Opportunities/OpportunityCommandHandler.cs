using Application.Abstractions;

using Domain.Opportunities;

namespace Application.Features.Opportunities;

public abstract class OpportunityCommandHandler(IAppDbContext db, ICurrentUser currentUser)
{
    protected async Task<OpportunityResponse> Execute(Guid id, Action<Opportunity> action, CancellationToken cancellationToken)
    {
        var opportunity = await db.GetOpportunityAsync(id, currentUser, cancellationToken);
        action(opportunity);
        await db.SaveChangesAsync(cancellationToken);
        return await db.GetResponseAsync(id, cancellationToken);
    }
}
