using Domain.Common;

namespace Domain.Accounts;

public sealed class Account
{
    private Account()
    {
    }

    public Account(string name, string taxId)
    {
        Id = Guid.CreateVersion7();
        Name = Guard.Required(name, "El nombre");
        TaxId = Guard.Required(taxId, "El RUC");
    }

    public Guid Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public string TaxId { get; private set; } = string.Empty;
}
