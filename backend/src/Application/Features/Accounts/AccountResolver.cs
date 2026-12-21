using Application.Abstractions;

using Domain.Accounts;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Accounts;

public static class AccountResolver
{
    public const string TaxIdPattern = @"^\d{11}$";

    public static async Task<Dictionary<string, Account>> ResolveAccountsAsync(
        this IAppDbContext db, IEnumerable<(string Name, string TaxId)> requested, CancellationToken cancellationToken)
    {
        var distinct = requested.DistinctBy(a => a.TaxId).ToList();
        var taxIds = distinct.Select(a => a.TaxId).ToList();
        var accounts = await db.Accounts.Where(a => taxIds.Contains(a.TaxId)).ToDictionaryAsync(a => a.TaxId, cancellationToken);

        foreach (var (name, taxId) in distinct.Where(a => !accounts.ContainsKey(a.TaxId)))
        {
            var account = new Account(name, taxId);
            db.Accounts.Add(account);
            accounts[taxId] = account;
        }

        return accounts;
    }
}
