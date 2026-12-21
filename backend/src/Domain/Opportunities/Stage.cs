namespace Domain.Opportunities;

public enum Stage
{
    Prospecting,
    Qualification,
    Proposal,
    Negotiation,
    Won,
    Lost
}

public static class StageRules
{
    public static readonly Stage[] Open = [Stage.Prospecting, Stage.Qualification, Stage.Proposal, Stage.Negotiation];

    public static bool IsOpen(this Stage stage) => stage is not (Stage.Won or Stage.Lost);

    public static int Probability(this Stage stage) => stage switch
    {
        Stage.Prospecting => 10,
        Stage.Qualification => 25,
        Stage.Proposal => 50,
        Stage.Negotiation => 75,
        Stage.Won => 100,
        _ => 0
    };
}
