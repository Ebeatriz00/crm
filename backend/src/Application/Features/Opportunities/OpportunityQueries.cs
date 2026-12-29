using Application.Abstractions;
using Application.Common;

using Domain.Opportunities;
using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Opportunities;

public static class OpportunityQueries
{
    public static IQueryable<Opportunity> VisibleTo(this IQueryable<Opportunity> opportunities, ICurrentUser user) =>
        user.Role.SeesAllOpportunities() ? opportunities : opportunities.Where(o => o.OwnerId == user.Id);

    public static async Task<Opportunity> GetOpportunityAsync(this IAppDbContext db, Guid id, ICurrentUser user, CancellationToken cancellationToken) =>
        await db.Opportunities.VisibleTo(user).SingleOrDefaultAsync(o => o.Id == id, cancellationToken)
        ?? throw new NotFoundException("la oportunidad");

    public static IQueryable<OpportunityResponse> ToResponses(this IQueryable<Opportunity> opportunities, IAppDbContext db) =>
        from o in opportunities
        join a in db.Accounts on o.AccountId equals a.Id
        join u in db.Users on o.OwnerId equals u.Id
        select new OpportunityResponse(
            o.Id,
            Opportunity.FormatCode(o.Number),
            o.Title,
            a.Name,
            a.TaxId,
            u.FullName,
            o.Amount,
            o.ExpectedClose,
            o.Stage,
            o.Stage.Probability(),
            o.LostReason,
            o.ClosedAt);

    public static Task<OpportunityResponse> GetResponseAsync(this IAppDbContext db, Guid id, CancellationToken cancellationToken) =>
        db.Opportunities.Where(o => o.Id == id).ToResponses(db).SingleAsync(cancellationToken);
}
