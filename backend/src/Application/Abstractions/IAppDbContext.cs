using Domain.Accounts;
using Domain.Opportunities;
using Domain.Users;

using Microsoft.EntityFrameworkCore;

namespace Application.Abstractions;

public interface IAppDbContext
{
    DbSet<User> Users { get; }
    DbSet<Account> Accounts { get; }
    DbSet<Opportunity> Opportunities { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
