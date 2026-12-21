using Domain.Common;
using Domain.Opportunities;

namespace Domain.Tests;

public sealed class OpportunityTests
{
    private static readonly DateTimeOffset Now = new(2026, 12, 15, 15, 0, 0, TimeSpan.Zero);

    private static Opportunity New(decimal amount = 12_000m) =>
        new(Guid.NewGuid(), Guid.NewGuid(), "Renovación de licencias", amount, new DateOnly(2027, 1, 31), Now);

    [Fact]
    public void Starts_in_prospecting_with_its_probability()
    {
        var opportunity = New();

        Assert.Equal(Stage.Prospecting, opportunity.Stage);
        Assert.Equal(10, opportunity.Stage.Probability());
    }

    [Fact]
    public void Can_move_back_and_forth_between_open_stages()
    {
        var opportunity = New();

        opportunity.MoveTo(Stage.Negotiation);
        opportunity.MoveTo(Stage.Qualification);

        Assert.Equal(Stage.Qualification, opportunity.Stage);
        Assert.Throws<DomainException>(() => opportunity.MoveTo(Stage.Won));
    }

    [Fact]
    public void Proposal_requires_an_amount()
    {
        var opportunity = New(0);

        Assert.Throws<DomainException>(() => opportunity.MoveTo(Stage.Proposal));
        opportunity.Update("Renovación", 500m, new DateOnly(2027, 1, 31));
        opportunity.MoveTo(Stage.Proposal);
        Assert.Throws<DomainException>(() => opportunity.Update("Renovación", 0, new DateOnly(2027, 1, 31)));
    }

    [Fact]
    public void Wins_only_after_a_proposal_and_then_is_closed()
    {
        var opportunity = New();

        Assert.Throws<DomainException>(() => opportunity.Win(Now));
        opportunity.MoveTo(Stage.Proposal);
        opportunity.Win(Now);

        Assert.Equal((Stage.Won, Now), (opportunity.Stage, opportunity.ClosedAt));
        Assert.Throws<DomainException>(() => opportunity.MoveTo(Stage.Negotiation));
        Assert.Throws<DomainException>(() => opportunity.Lose("Precio", Now));
    }

    [Fact]
    public void Losing_requires_a_reason()
    {
        var opportunity = New();

        Assert.Throws<DomainException>(() => opportunity.Lose(" ", Now));
        opportunity.Lose("Eligió a la competencia", Now);

        Assert.Equal(Stage.Lost, opportunity.Stage);
        Assert.Equal(0, opportunity.Stage.Probability());
    }
}
