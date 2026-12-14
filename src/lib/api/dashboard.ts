import { authClient } from "../auth-client";
import { getMyOrders, getVendorOrders } from "./order";
import { getMyMenuItems } from "./menu";
import { getVendorSubscription } from "./subscription";
import type { AdminDashboardStatistics, AdminDashboardResponse, CustomerDashboardData, VendorDashboardData } from "../../types/dashboard";

export const getCustomerDashboard = async (): Promise<CustomerDashboardData> => {
    const orders = await getMyOrders();
    return { orders };
};

export const getVendorDashboard = async (): Promise<VendorDashboardData> => {
    const [orders, menuItems, subscription] = await Promise.all([getVendorOrders(), getMyMenuItems(), getVendorSubscription()]);
    return {
        orders,
        menuItems: {
            total: menuItems.length,
            pending: menuItems.filter((item) => item.status === "pending").length,
            approved: menuItems.filter((item) => item.status === "approved").length,
            rejected: menuItems.filter((item) => item.status === "rejected").length,
            inactive: menuItems.filter((item) => item.status === "inactive").length,
        },
        subscription,
    };
};

export const getAdminDashboard = async (): Promise<AdminDashboardStatistics> => {
    const { data, error } = await authClient.token();
    if (error || !data?.token) {
        throw new Error("Please sign in to view dashboard statistics.");
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/dashboard/stats`, {
        method: "GET",
        headers: { Authorization: `Bearer ${data.token}` },
        cache: "no-store",
    });
    const result: AdminDashboardResponse = await response.json();
    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to retrieve dashboard statistics.");
    }
    return result.data;
};