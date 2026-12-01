import { requireRole } from "../../../../lib/require-auth";
import AdminMenuList from "../../../../components/dashboard/admin/AdminMenuList";

export default async function AdminManageMenuPage() {
    await requireRole("admin");

    return (
        <div className="min-w-0 space-y-6">
            <div>
                <p className="font-accent text-2xl font-bold text-primary">
                    Marketplace management
                </p>
                <h1 className="mt-1 font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                    Manage Menu
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Monitor and review menu submissions
                    from all marketplace vendors.
                </p>
            </div>
            <AdminMenuList />
        </div>
    );
}