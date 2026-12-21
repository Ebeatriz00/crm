using Domain.Accounts;
using Domain.Opportunities;
using Domain.Users;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Infrastructure.Persistence.Configurations;

internal sealed class OpportunityConfiguration : IEntityTypeConfiguration<Opportunity>
{
    public const string NumberSequence = "opportunity_numbers";

    public void Configure(EntityTypeBuilder<Opportunity> builder)
    {
        builder.ToTable("opportunities");
        builder.Property(o => o.Number).HasDefaultValueSql($"nextval('{NumberSequence}')");
        builder.HasIndex(o => o.Number).IsUnique();
        builder.Ignore(o => o.Code);
        builder.Property(o => o.Title).HasMaxLength(150);
        builder.Property(o => o.LostReason).HasMaxLength(300);
        builder.Property<uint>("RowVersion").HasColumnName("xmin").IsRowVersion();
        builder.HasIndex(o => new { o.OwnerId, o.ClosedAt });

        builder.HasOne<Account>().WithMany().HasForeignKey(o => o.AccountId);
        builder.HasOne<User>().WithMany().HasForeignKey(o => o.OwnerId);
    }
}
