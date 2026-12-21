using Application.Abstractions;

using FluentValidation;

namespace Application.Features.Opportunities.UpdateOpportunity;

public sealed record UpdateOpportunityRequest(string Title, decimal Amount, DateOnly ExpectedClose) : IOpportunityDetails;

public sealed class UpdateOpportunityValidator : AbstractValidator<UpdateOpportunityRequest>
{
    public UpdateOpportunityValidator() => Include(new OpportunityDetailsValidator());
}

public sealed class UpdateOpportunityHandler(IAppDbContext db, ICurrentUser currentUser) : OpportunityCommandHandler(db, currentUser)
{
    public Task<OpportunityResponse> Handle(Guid id, UpdateOpportunityRequest request, CancellationToken cancellationToken) =>
        Execute(id, o => o.Update(request.Title, request.Amount, request.ExpectedClose), cancellationToken);
}
