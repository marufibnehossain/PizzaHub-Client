import type { LucideIcon } from "lucide-react";
import type { UserRole } from "./auth";
import type { Order, OrderStatistics } from "./order";
import type { SubscriptionInfo } from "./subscription";
import type { AdminUserStatistics } from "./user-management";

export interface DashboardUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    image?: string | null;
}

export interface DashboardNavItem {
    label: string;
    href: string;
    icon: LucideIcon;
    enabled: boolean;
}

export interface DashboardMenuStatistics {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
    inactive: number;
}

export interface DashboardPaymentStatistics {
    totalTransactions: number;
    totalRevenue: number;
    currency: string;
}

export interface AdminDashboardStatistics {
    users: AdminUserStatistics;
    menuItems: DashboardMenuStatistics;
    orders: OrderStatistics;
    payments: DashboardPaymentStatistics;
}

export interface AdminDashboardResponse {
    success: boolean;
    message: string;
    data?: AdminDashboardStatistics;
}

export interface CustomerDashboardData {
    orders: Order[];
}

export interface VendorDashboardData {
    orders: Order[];
    menuItems: DashboardMenuStatistics;
    subscription: SubscriptionInfo;
}

export type DashboardOverviewData = { role: "customer"; data: CustomerDashboardData } | { role: "vendor"; data: VendorDashboardData } | { role: "admin"; data: AdminDashboardStatistics };

export interface DashboardChartItem {
    label: string;
    value: number;
}

export interface DashboardStatItem {
    label: string;
    value: string | number;
    icon: LucideIcon;
    className: string;
}