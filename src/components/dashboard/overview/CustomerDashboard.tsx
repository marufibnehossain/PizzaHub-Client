import { ShoppingBag, Clock3, CircleCheck, CircleX, Pizza, ClipboardList } from "lucide-react";
import DashboardStatisticsCards from "./DashboardStatisticsCards";
import DashboardBarChart from "./DashboardBarChart";
import DashboardRecentOrders from "./DashboardRecentOrders";
import DashboardQuickLink from "./DashboardQuickLink";
import { getOrderStatistics, getOrderChartData } from "../../../lib/dashboard-statistics";
import type { CustomerDashboardData, DashboardStatItem } from "../../../types/dashboard";

interface CustomerDashboardProps {
    data: CustomerDashboardData;
}

export default function CustomerDashboard({ data }: CustomerDashboardProps) {
    const statistics = getOrderStatistics(data.orders);
    const cards: DashboardStatItem[] = [
        { label: "Total orders", value: statistics.total, icon: ShoppingBag, className: "bg-primary/10 text-primary" },
        { label: "Pending orders", value: statistics.pending, icon: Clock3, className: "bg-warning/10 text-warning" },
        { label: "Accepted orders", value: statistics.accepted, icon: CircleCheck, className: "bg-success/10 text-success" },
        { label: "Cancelled orders", value: statistics.cancelled, icon: CircleX, className: "bg-destructive/10 text-destructive" },
    ];
    return (
        <div className="space-y-5">
            <DashboardStatisticsCards items={cards} />
            <div className="grid gap-3 sm:grid-cols-2">
                <DashboardQuickLink title="Explore menu" description="Discover your next favourite pizza." href="/menu" icon={Pizza} />
                <DashboardQuickLink title="My orders" description="Track and manage your orders." href="/dashboard/customer/orders" icon={ClipboardList} />
            </div>
            <div className="grid gap-5 xl:grid-cols-2">
                <DashboardBarChart title="Order breakdown" description="An overview of your order statuses." data={getOrderChartData(statistics)} />
                <DashboardRecentOrders orders={data.orders} href="/dashboard/customer/orders" />
            </div>
        </div>
    );
}