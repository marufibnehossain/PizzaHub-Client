import VendorOrdersList from "../../../../components/dashboard/vendor/VendorOrdersList";
import { requireRole } from "../../../../lib/require-auth";

export default async function VendorOrdersPage() {
    await requireRole("vendor");

    return (
        <div className="space-y-6">
            <div>
                <h1 className="font-heading text-3xl font-semibold tracking-tight">Manage Orders</h1>
                <p className="mt-2 text-sm text-muted-foreground">Review incoming customer orders, manage decisions and track order statuses.</p>
            </div>
            <VendorOrdersList />
        </div>
    );
}