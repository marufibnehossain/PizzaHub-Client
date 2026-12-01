import { authClient } from "../auth-client";
import type {
    AdminMenuItem,
    AdminMenuItemResponse,
    AdminMenuItemsResponse,
    MenuReviewInput,
} from "../../types/menu";

export const getAdminMenuItems = async (): Promise<AdminMenuItem[]> => {
    const { data, error } =
        await authClient.token();

    if (error || !data?.token) {
        throw new Error("Unable to verify your session.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/menu-items`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${data.token}`,
        },
        cache: "no-store",
    });

    const result: AdminMenuItemsResponse = await response.json();

    if (!response.ok || !result.success || !Array.isArray(result.data)) {
        throw new Error(result.message || "Failed to retrieve menu items.");
    }

    return result.data;
};

export const getAdminMenuItem = async (id: string): Promise<AdminMenuItem> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Unable to verify your session.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/menu-items/${id}`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${data.token}`,
        },
        cache: "no-store",
    });

    const result: AdminMenuItemResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to retrieve menu item.");
    }

    return result.data;
};

export const reviewMenuItem = async (id: string, review: MenuReviewInput): Promise<AdminMenuItem> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Unable to verify your session.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/menu-items/${id}/status`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify(review),
    });

    const result: AdminMenuItemResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to review menu item.");
    }

    return result.data;
};