using Domain.Common;

namespace Domain.Opportunities;

public sealed class Opportunity
{
    private Opportunity()
    {
    }

    public Opportunity(Guid accountId, Guid ownerId, string title, decimal amount, DateOnly expectedClose, DateTimeOffset now)
    {
        Id = Guid.CreateVersion7();
        AccountId = accountId;
        OwnerId = ownerId;
        Stage = Stage.Prospecting;
        CreatedAt = now;
        Update(title, amount, expectedClose);
    }

    public Guid Id { get; private set; }
    public int Number { get; private set; }
    public Guid AccountId { get; private set; }
    public Guid OwnerId { get; private set; }
    public string Title { get; private set; } = string.Empty;
    public decimal Amount { get; private set; }
    public DateOnly ExpectedClose { get; private set; }
    public Stage Stage { get; private set; }
    public string? LostReason { get; private set; }
    public DateTimeOffset CreatedAt { get; private set; }
    public DateTimeOffset? ClosedAt { get; private set; }

    public string Code => FormatCode(Number);

    public static string FormatCode(int number) => $"OPP-{number:D5}";

    public void Update(string title, decimal amount, DateOnly expectedClose)
    {
        EnsureOpen();
        if (Stage >= Stage.Proposal && amount <= 0)
        {
            throw new DomainException("An opportunity with a proposal must have an amount.");
        }

        Title = Guard.Required(title, nameof(Title));
        Amount = Guard.NotNegative(amount, nameof(Amount));
        ExpectedClose = expectedClose;
    }

    public void MoveTo(Stage stage)
    {
        EnsureOpen();
        if (!stage.IsOpen())
        {
            throw new DomainException("Use win or lose to close an opportunity.");
        }

        if (stage >= Stage.Proposal && Amount <= 0)
        {
            throw new DomainException("Set an amount before sending a proposal.");
        }

        Stage = stage;
    }

    public void Win(DateTimeOffset now)
    {
        EnsureOpen();
        if (Stage < Stage.Proposal)
        {
            throw new DomainException("Only opportunities with a proposal can be won.");
        }

        Close(Stage.Won, null, now);
    }

    public void Lose(string reason, DateTimeOffset now)
    {
        EnsureOpen();
        Close(Stage.Lost, Guard.Required(reason, "Reason"), now);
    }

    private void Close(Stage stage, string? reason, DateTimeOffset now)
    {
        Stage = stage;
        LostReason = reason;
        ClosedAt = now;
    }

    private void EnsureOpen()
    {
        if (!Stage.IsOpen())
        {
            throw new DomainException("The opportunity is already closed.");
        }
    }
}
