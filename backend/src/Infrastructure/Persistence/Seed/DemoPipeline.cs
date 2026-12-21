using Domain.Accounts;
using Domain.Opportunities;
using Domain.Users;

namespace Infrastructure.Persistence.Seed;

internal static class DemoPipeline
{
    private static readonly string[] Companies =
    [
        "Comercial Andina Demo SAC", "Logística del Pacífico Demo SAC", "Clínica Los Olivos Demo SAC", "Agroexport Norte Demo SAC",
        "Constructora Lima Demo SAC", "Textiles del Sur Demo SAC", "Minera Altiplano Demo SAC", "Retail Express Demo SAC",
        "Colegio San Marcos Demo SAC", "Transportes Huaral Demo SAC"
    ];

    private static readonly string[] Deals =
    [
        "Renovación de licencias", "Implementación de ERP", "Soporte anual", "Migración a la nube", "Capacitación de usuarios",
        "Licencias adicionales", "Integración con e-commerce", "Mesa de ayuda 24/7"
    ];

    private static readonly string[] LostReasons = ["Precio", "Eligió a la competencia", "Proyecto postergado", "Sin presupuesto"];

    public static List<Account> Accounts() =>
        [.. Companies.Select((name, i) => new Account(name, $"20600000{i + 200:D3}"))];

    public static List<Opportunity> Opportunities(IReadOnlyList<Account> accounts, IReadOnlyList<User> users, DateTimeOffset now)
    {
        var random = new Random(11);
        var sellers = users.Where(u => u.Role == Role.User).ToList();

        return [.. Enumerable.Range(0, 48).Select(i =>
        {
            var created = now.AddDays(-random.Next(5, 180));
            var amount = random.Next(3, 90) * 1000m;
            var opportunity = new Opportunity(
                accounts[i % accounts.Count].Id,
                sellers[i % sellers.Count].Id,
                Deals[i % Deals.Length],
                amount,
                DateOnly.FromDateTime(now.AddDays(random.Next(-20, 120)).Date),
                created);

            var outcome = random.NextDouble();
            if (outcome < 0.55)
            {
                opportunity.MoveTo(StageRules.Open[random.Next(StageRules.Open.Length)]);
                return opportunity;
            }

            var closedAt = created + ((now - created) * random.NextDouble());
            opportunity.MoveTo(Stage.Negotiation);
            if (outcome < 0.8)
            {
                opportunity.Win(closedAt);
            }
            else
            {
                opportunity.Lose(LostReasons[i % LostReasons.Length], closedAt);
            }

            return opportunity;
        })];
    }
}
