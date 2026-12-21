using Application.Abstractions;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Accounts;

public sealed record AccountResponse(Guid Id, string Name, string TaxId);

public sealed class ListAccountsHandler(IAppDbContext db)
{
    public Task<List<AccountResponse>> Handle(CancellationToken cancellationToken) =>
        db.Accounts.OrderBy(a => a.Name).Select(a => new AccountResponse(a.Id, a.Name, a.TaxId)).ToListAsync(cancellationToken);
}
