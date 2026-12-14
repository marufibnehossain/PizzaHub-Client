import { Pizza, CircleCheck, ShoppingBag, Clock3, PlusCircle, ClipboardList, Utensils } from "lucide-react";
import DashboardStatisticsCards from "./DashboardStatisticsCards";
import DashboardBarChart from "./DashboardBarChart";
import DashboardRecentOrders from "./DashboardRecentOrders";
import DashboardQuickLink from "./DashboardQuickLink";
import DashboardMembershipCard from "./DashboardMembershipCard";
import { getOrderStatistics, getOrderChartData, getMenuChartData } from "../../../lib/dashboard-statistics";
import type { VendorDashboardData, DashboardStatItem } from "../../../types/dashboard";

interface VendorDashboardProps {
    data: VendorDashboardData;
}

export default function VendorDashboard({ data }: VendorDashboardProps) {
    const orderStatistics = getOrderStatistics(data.orders);
    const cards: DashboardStatItem[] = [
        { label: "Menu items", value: data.menuItems.total, icon: Pizza, className: "bg-primary/10 text-primary" },
        { label: "Approved items", value: data.menuItems.approved, icon: CircleCheck, className: "bg-success/10 text-success" },
        { label: "Total orders", value: orderStatistics.total, icon: ShoppingBag, className: "bg-info/10 text-info" },
        { label: "Pending orders", value: orderStatistics.pending, icon: Clock3, className: "bg-warning/10 text-warning" },
    ];
    return (
        <div className="space-y-5">
            <DashboardStatisticsCards items={cards} />
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <DashboardQuickLink title="My menu" description="Manage your existing menu items." href="/dashboard/vendor/menu" icon={Utensils} />
                <DashboardQuickLink title="Add menu item" description="Submit a new product for approval." href="/dashboard/vendor/add-item" icon={PlusCircle} />
                <DashboardQuickLink title="Manage orders" description="Review incoming customer orders." href="/dashboard/vendor/orders" icon={ClipboardList} />
            </div>
            <DashboardMembershipCard subscription={data.subscription} />
            <div className="grid gap-5 xl:grid-cols-2">
                <DashboardBarChart title="Menu status" description="Your menu items grouped by approval status." data={getMenuChartData(data.menuItems)} />
                <DashboardBarChart title="Order breakdown" description="Customer orders grouped by status." data={getOrderChartData(orderStatistics)} color="var(--chart-2)" />
            </div>
            <DashboardRecentOrders orders={data.orders} href="/dashboard/vendor/orders" />
        </div>
    );
}