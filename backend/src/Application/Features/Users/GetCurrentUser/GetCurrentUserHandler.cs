using Application.Abstractions;
using Application.Common;

using Microsoft.EntityFrameworkCore;

namespace Application.Features.Users.GetCurrentUser;

public sealed class GetCurrentUserHandler(IAppDbContext db, ICurrentUser currentUser)
{
    public async Task<UserResponse> Handle(CancellationToken cancellationToken)
    {
        var user = await db.Users.AsNoTracking().SingleOrDefaultAsync(u => u.Id == currentUser.Id, cancellationToken)
            ?? throw new NotFoundException("el usuario");

        return UserResponse.From(user);
    }
}
