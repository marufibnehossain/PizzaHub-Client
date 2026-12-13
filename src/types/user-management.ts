import type { UserRole } from "./auth";
import type { SubscriptionPlan } from "./subscription";

export type ManageableUserRole = Exclude<UserRole, "admin">;
export type UserRoleFilter = UserRole | "all";
export type UserAccountStatusFilter = "all" | "active" | "blocked";

export interface AdminUser {
    _id: string;
    name: string;
    email: string;
    image?: string | null;
    role: UserRole;
    isBlocked: boolean;
    businessName?: string | null;
    subscriptionPlan: SubscriptionPlan | null;
    subscriptionExpiresAt: string | null;
    createdAt: string;
    updatedAt: string;
}

export interface AdminUsersResponse {
    success: boolean;
    message: string;
    data: AdminUser[];
}

export interface UpdateUserRoleInput {
    role: ManageableUserRole;
}

export interface UpdateUserRoleResult {
    _id: string;
    role: ManageableUserRole;
}

export interface UpdateUserRoleResponse {
    success: boolean;
    message: string;
    data?: UpdateUserRoleResult;
}

export interface UpdateUserBlockInput {
    isBlocked: boolean;
}

export interface UpdateUserBlockResult {
    _id: string;
    isBlocked: boolean;
}

export interface UpdateUserBlockResponse {
    success: boolean;
    message: string;
    data?: UpdateUserBlockResult;
}

export interface AdminUserStatistics {
    total: number;
    customers: number;
    vendors: number;
    admins: number;
    blocked: number;
}

export type AdminUserAction = "change-role" | "block" | "unblock";

export interface SelectedAdminUserAction {
    user: AdminUser;
    action: AdminUserAction;
}

export interface AdminUserActionsProps {
    user: AdminUser;
    onAction: (user: AdminUser, action: AdminUserAction) => void;
}