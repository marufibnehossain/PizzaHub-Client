import type { Order, OrderStatistics } from "../types/order";
import type { AdminUserStatistics } from "../types/user-management";
import type { DashboardChartItem, DashboardMenuStatistics } from "../types/dashboard";

export const getOrderStatistics = (orders: Order[]): OrderStatistics => {
    return {
        total: orders.length,
        pending: orders.filter((order) => order.status === "pending").length,
        accepted: orders.filter((order) => order.status === "accepted").length,
        rejected: orders.filter((order) => order.status === "rejected").length,
        cancelled: orders.filter((order) => order.status === "cancelled").length,
    };
};

export const getOrderChartData = (statistics: OrderStatistics): DashboardChartItem[] => [
    { label: "Pending", value: statistics.pending },
    { label: "Accepted", value: statistics.accepted },
    { label: "Rejected", value: statistics.rejected },
    { label: "Cancelled", value: statistics.cancelled },
];

export const getMenuChartData = (statistics: DashboardMenuStatistics): DashboardChartItem[] => [
    { label: "Pending", value: statistics.pending },
    { label: "Approved", value: statistics.approved },
    { label: "Rejected", value: statistics.rejected },
    { label: "Inactive", value: statistics.inactive },
];

export const getUserChartData = (statistics: AdminUserStatistics): DashboardChartItem[] => [
    { label: "Customers", value: statistics.customers },
    { label: "Vendors", value: statistics.vendors },
    { label: "Admins", value: statistics.admins },
];