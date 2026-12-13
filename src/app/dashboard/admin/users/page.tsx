import AdminUsersList from "../../../../components/dashboard/admin/AdminUsersList";
import { requireRole } from "../../../../lib/require-auth";

export default async function AdminUsersPage() {
    await requireRole("admin");
    return (
        <div className="space-y-6">
            <div>
                <h1 className="font-heading text-3xl font-semibold tracking-tight">Manage Users</h1>
                <p className="mt-2 text-sm text-muted-foreground">Manage registered accounts, user roles and access to the PizzaHub marketplace.</p>
            </div>
            <AdminUsersList />
        </div>
    );
}