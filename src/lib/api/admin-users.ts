import { authClient } from "../auth-client";
import type { AdminUser, AdminUsersResponse, UpdateUserRoleInput, UpdateUserRoleResult, UpdateUserRoleResponse, UpdateUserBlockInput, UpdateUserBlockResult, UpdateUserBlockResponse } from "../../types/user-management";

export const getAdminUsers = async (): Promise<AdminUser[]> => {
    const { data, error } = await authClient.token();
    if (error || !data?.token) {
        throw new Error("Please sign in to manage users.");
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/users`, {
        method: "GET",
        headers: { Authorization: `Bearer ${data.token}` },
        cache: "no-store",
    });
    const result: AdminUsersResponse = await response.json();
    if (!response.ok || !result.success || !Array.isArray(result.data)) {
        throw new Error(result.message || "Failed to retrieve users.");
    }
    return result.data;
};

export const updateAdminUserRole = async (userId: string, input: UpdateUserRoleInput): Promise<UpdateUserRoleResult> => {
    const { data, error } = await authClient.token();
    if (error || !data?.token) {
        throw new Error("Please sign in to manage users.");
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/users/${userId}/role`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${data.token}`, "Content-Type": "application/json" },
        body: JSON.stringify(input),
    });
    const result: UpdateUserRoleResponse = await response.json();
    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to update user role.");
    }
    return result.data;
};

export const updateAdminUserBlock = async (userId: string, input: UpdateUserBlockInput): Promise<UpdateUserBlockResult> => {
    const { data, error } = await authClient.token();
    if (error || !data?.token) {
        throw new Error("Please sign in to manage users.");
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/users/${userId}/block`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${data.token}`, "Content-Type": "application/json" },
        body: JSON.stringify(input),
    });
    const result: UpdateUserBlockResponse = await response.json();
    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to update account status.");
    }
    return result.data;
};