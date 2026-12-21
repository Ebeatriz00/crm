using Application.Abstractions;
using Application.Features.Accounts;

using Domain.Opportunities;

using FluentValidation;

namespace Application.Features.Opportunities.CreateOpportunity;

public sealed record CreateOpportunityRequest(string AccountName, string AccountTaxId, string Title, decimal Amount, DateOnly ExpectedClose)
    : IOpportunityDetails;

public sealed class CreateOpportunityValidator : AbstractValidator<CreateOpportunityRequest>
{
    public CreateOpportunityValidator()
    {
        Include(new OpportunityDetailsValidator());
        RuleFor(x => x.AccountName).NotEmpty().MaximumLength(200);
        RuleFor(x => x.AccountTaxId).Matches(AccountResolver.TaxIdPattern).WithMessage("The tax id must have 11 digits.");
    }
}

public sealed class CreateOpportunityHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
{
    public async Task<OpportunityResponse> Handle(CreateOpportunityRequest request, CancellationToken cancellationToken)
    {
        var accounts = await db.ResolveAccountsAsync([(request.AccountName, request.AccountTaxId)], cancellationToken);
        var opportunity = new Opportunity(accounts[request.AccountTaxId].Id, currentUser.Id, request.Title, request.Amount, request.ExpectedClose, timeProvider.GetUtcNow());

        db.Opportunities.Add(opportunity);
        await db.SaveChangesAsync(cancellationToken);
        return await db.GetResponseAsync(opportunity.Id, cancellationToken);
    }
}
