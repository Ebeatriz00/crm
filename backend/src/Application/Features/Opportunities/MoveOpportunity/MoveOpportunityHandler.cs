using Application.Abstractions;

using Domain.Opportunities;

using FluentValidation;

namespace Application.Features.Opportunities.MoveOpportunity;

public sealed record MoveOpportunityRequest(Stage Stage);

public sealed class MoveOpportunityValidator : AbstractValidator<MoveOpportunityRequest>
{
    public MoveOpportunityValidator() => RuleFor(x => x.Stage).IsInEnum();
}

public sealed class MoveOpportunityHandler(IAppDbContext db, ICurrentUser currentUser) : OpportunityCommandHandler(db, currentUser)
{
    public Task<OpportunityResponse> Handle(Guid id, MoveOpportunityRequest request, CancellationToken cancellationToken) =>
        Execute(id, o => o.MoveTo(request.Stage), cancellationToken);
}
