import VendorSubscriptionDashboard from "../../../../components/dashboard/vendor/VendorSubscriptionDashboard";
import { requireRole } from "../../../../lib/require-auth";
import type { SubscriptionSearchParams } from "../../../../types/subscription";

interface VendorSubscriptionPageProps {
    searchParams: Promise<SubscriptionSearchParams>;
}

export default async function VendorSubscriptionPage({ searchParams }: VendorSubscriptionPageProps) {
    await requireRole("vendor");
    const params = await searchParams;
    const payment = params.payment === "success" || params.payment === "cancelled" ? params.payment : "";
    const sessionId = typeof params.session_id === "string" ? params.session_id : "";

    return (
        <div className="space-y-6">
            <div>
                <h1 className="font-heading text-3xl font-semibold tracking-tight">Subscription</h1>
                <p className="mt-2 text-sm text-muted-foreground">Manage your membership and unlock more opportunities for your business.</p>
            </div>
            <VendorSubscriptionDashboard key={`${payment}-${sessionId}`} payment={payment} sessionId={sessionId} />
        </div>
    );
}