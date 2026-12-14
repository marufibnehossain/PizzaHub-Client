import { requireAuth } from "../../lib/require-auth";
import DashboardOverview from "../../components/dashboard/overview/DashboardOverview";

export default async function DashboardPage() {
    const user = await requireAuth();
    const descriptions = {
        customer: "Track your orders and discover your next favourite pizza.",
        vendor: "Monitor your menu, customer orders and subscription.",
        admin: "Monitor marketplace activity, registered users and subscription payments.",
    };
    return (
        <div className="space-y-6">
            <div>
                <p className="font-accent text-xl text-primary capitalize">{user.role} dashboard</p>
                <h1 className="mt-1 font-heading text-3xl font-semibold tracking-tight md:text-4xl">Welcome back, {user.name}!</h1>
                <p className="mt-2 text-sm text-muted-foreground">{descriptions[user.role]}</p>
            </div>
            <DashboardOverview key={`${user.id}-${user.role}`} role={user.role} />
        </div>
    );
}