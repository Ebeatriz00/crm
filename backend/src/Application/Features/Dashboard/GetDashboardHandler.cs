using Application.Abstractions;
using Application.Features.Opportunities;

using Domain.Opportunities;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Dashboard;

public sealed record StageTotal(Stage Stage, int Count, decimal Amount);

public sealed record MonthTotal(string Month, decimal Won, decimal Lost);

public sealed record DashboardResponse(decimal OpenPipeline, decimal WeightedForecast, decimal WinRate, int OpenCount, IReadOnlyList<StageTotal> Stages, IReadOnlyList<MonthTotal> Months);

public sealed class GetDashboardHandler(IAppDbContext db, ICurrentUser currentUser, TimeProvider timeProvider)
{
    private const int Months = 6;

    public async Task<DashboardResponse> Handle(CancellationToken cancellationToken)
    {
        var now = timeProvider.GetUtcNow();
        var firstMonth = new DateTimeOffset(now.Year, now.Month, 1, 0, 0, 0, TimeSpan.Zero).AddMonths(1 - Months);
        var rows = await db.Opportunities.VisibleTo(currentUser)
            .Where(o => o.ClosedAt == null || o.ClosedAt >= firstMonth)
            .Select(o => new { o.Stage, o.Amount, o.ClosedAt })
            .ToListAsync(cancellationToken);

        var open = rows.Where(r => r.Stage.IsOpen()).ToList();
        var closed = rows.Where(r => r.ClosedAt is not null).ToList();
        var won = closed.Count(r => r.Stage == Stage.Won);

        var stages = StageRules.Open
            .Select(s => new StageTotal(s, open.Count(r => r.Stage == s), open.Where(r => r.Stage == s).Sum(r => r.Amount)))
            .ToList();

        var months = Enumerable.Range(0, Months).Select(i =>
        {
            var start = firstMonth.AddMonths(i);
            var inMonth = closed.Where(r => r.ClosedAt >= start && r.ClosedAt < start.AddMonths(1)).ToList();
            return new MonthTotal(
                start.ToString("yyyy-MM", System.Globalization.CultureInfo.InvariantCulture),
                inMonth.Where(r => r.Stage == Stage.Won).Sum(r => r.Amount),
                inMonth.Where(r => r.Stage == Stage.Lost).Sum(r => r.Amount));
        }).ToList();

        return new DashboardResponse(
            open.Sum(r => r.Amount),
            open.Sum(r => r.Amount * r.Stage.Probability() / 100m),
            closed.Count == 0 ? 0 : Math.Round(won * 100m / closed.Count, 1),
            open.Count,
            stages,
            months);
    }
}
