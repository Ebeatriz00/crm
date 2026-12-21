namespace Domain.Users;

public static class RolePermissions
{
    public static bool SeesAllOpportunities(this Role role) => role is Role.Admin or Role.Approver;
}
