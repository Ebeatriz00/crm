using Domain.Opportunities;

namespace Application.Features.Opportunities;

public sealed record OpportunityResponse(
    Guid Id,
    string Code,
    string Title,
    string AccountName,
    string AccountTaxId,
    string OwnerName,
    decimal Amount,
    DateOnly ExpectedClose,
    Stage Stage,
    int Probability,
    string? LostReason,
    DateTimeOffset? ClosedAt);
