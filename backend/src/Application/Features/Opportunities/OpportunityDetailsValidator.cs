using FluentValidation;

namespace Application.Features.Opportunities;

public interface IOpportunityDetails
{
    string Title { get; }
    decimal Amount { get; }
    DateOnly ExpectedClose { get; }
}

public sealed class OpportunityDetailsValidator : AbstractValidator<IOpportunityDetails>
{
    public OpportunityDetailsValidator()
    {
        RuleFor(x => x.Title).NotEmpty().MaximumLength(150);
        RuleFor(x => x.Amount).GreaterThanOrEqualTo(0).PrecisionScale(14, 2, true);
        RuleFor(x => x.ExpectedClose).NotEmpty();
    }
}
