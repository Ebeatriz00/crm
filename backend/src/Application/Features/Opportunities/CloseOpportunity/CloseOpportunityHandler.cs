using Application.Abstractions;

using FluentValidation;

namespace Application.Features.Opportunities.CloseOpportunity;

public sealed record CloseOpportunityRequest(bool Won, string? LostReason);

public sealed class CloseOpportunityValidator : AbstractValidator<CloseOpportunityRequest>
{
    public CloseOpportunityValidator()
    {
        RuleFor(x => x.LostReason).NotEmpty().When(x => !x.Won).WithMessage("A reason is required to lose an opportunity.");
        RuleFor(x => x.LostReason).MaximumLength(300);
    }
}

public sealed class CloseOpportunityHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
    : OpportunityCommandHandler(db, currentUser)
{
    public Task<OpportunityResponse> Handle(Guid id, CloseOpportunityRequest request, CancellationToken cancellationToken) =>
        Execute(id, o =>
        {
            if (request.Won)
            {
                o.Win(timeProvider.GetUtcNow());
            }
            else
            {
                o.Lose(request.LostReason!, timeProvider.GetUtcNow());
            }
        }, cancellationToken);
}
