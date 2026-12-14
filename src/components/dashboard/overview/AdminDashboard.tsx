import { Users, Pizza, ShoppingBag, Wallet, UserRoundCog, ClipboardCheck, ReceiptText } from "lucide-react";
import DashboardStatisticsCards from "./DashboardStatisticsCards";
import DashboardBarChart from "./DashboardBarChart";
import DashboardUserChart from "./DashboardUserChart";
import DashboardQuickLink from "./DashboardQuickLink";
import { getOrderChartData, getMenuChartData } from "../../../lib/dashboard-statistics";
import { formatSubscriptionPrice } from "../../../lib/format";
import type { AdminDashboardStatistics, DashboardStatItem } from "../../../types/dashboard";

interface AdminDashboardProps {
    data: AdminDashboardStatistics;
}

export default function AdminDashboard({ data }: AdminDashboardProps) {
    const cards: DashboardStatItem[] = [
        { label: "Total users", value: data.users.total, icon: Users, className: "bg-primary/10 text-primary" },
        { label: "Menu items", value: data.menuItems.total, icon: Pizza, className: "bg-info/10 text-info" },
        { label: "Total orders", value: data.orders.total, icon: ShoppingBag, className: "bg-warning/10 text-warning" },
        { label: "Subscription revenue", value: formatSubscriptionPrice(data.payments.totalRevenue, data.payments.currency), icon: Wallet, className: "bg-success/10 text-success" },
    ];
    return (
        <div className="space-y-5">
            <DashboardStatisticsCards items={cards} />
            <p className="text-xs text-muted-foreground">Subscription revenue represents verified Stripe test payments.</p>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <DashboardQuickLink title="Manage users" description={`${data.users.blocked} blocked accounts`} href="/dashboard/admin/users" icon={UserRoundCog} />
                <DashboardQuickLink title="Manage menu" description={`${data.menuItems.pending} items awaiting review`} href="/dashboard/admin/menu" icon={ClipboardCheck} />
                <DashboardQuickLink title="Transactions" description={`${data.payments.totalTransactions} verified payments`} href="/dashboard/admin/transactions" icon={ReceiptText} />
            </div>
            <div className="grid gap-5 xl:grid-cols-2">
                <DashboardUserChart statistics={data.users} />
                <DashboardBarChart title="Order breakdown" description="Platform-wide customer order statuses." data={getOrderChartData(data.orders)} />
            </div>
            <DashboardBarChart title="Menu status" description="Marketplace menu items grouped by approval status." data={getMenuChartData(data.menuItems)} color="var(--chart-2)" />
        </div>
    );
}