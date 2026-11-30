import { authClient } from "../auth-client";
import type {
    CreateMenuItemInput,
    UpdateMenuItemInput,
    MenuItem,
    MenuItemResponse,
    MenuItemsResponse,
    DeleteMenuItemResponse,
    MenuAvailabilityAction,
    MenuAvailabilityInput,
} from "../../types/menu";

export const createMenuItem = async (menuItem: CreateMenuItemInput): Promise<MenuItem> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Unable to verify your session. Please sign in again.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu-items`,{
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify(menuItem),
    });

    const result: MenuItemResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to create menu item.");
    }

    return result.data;
};

export const getMyMenuItems = async (): Promise<MenuItem[]> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error(
            "Unable to verify your session. Please sign in again."
        );
    }

    const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/menu-items/my-items`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${data.token}`,
            },
            cache: "no-store",
        }
    );

    const result: MenuItemsResponse = await response.json();

    if (
        !response.ok ||
        !result.success ||
        !Array.isArray(result.data)
    ) {
        throw new Error(
            result.message || "Failed to retrieve menu items."
        );
    }

    return result.data;
};

export const getVendorMenuItem = async (id: string): Promise<MenuItem> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error(
            "Unable to verify your session."
        );
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu-items/${id}/vendor`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${data.token}`,
        },
        cache: "no-store",
    });

    const result: MenuItemResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new Error(
            result.message || "Failed to retrieve menu item."
        );
    }

    return result.data;
};

export const updateMenuItem = async (id: string, menuItem: UpdateMenuItemInput): Promise<MenuItem> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error(
            "Unable to verify your session."
        );
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu-items/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify(menuItem),
    });

    const result: MenuItemResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new Error(
            result.message || "Failed to update menu item."
        );
    }

    return result.data;
};

export const deleteMenuItem = async (id: string): Promise<string> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error(
            "Unable to verify your session."
        );
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu-items/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${data.token}`,
        },
    });

    const result: DeleteMenuItemResponse = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(
            result.message || "Failed to delete menu item."
        );
    }

    return result.message;
};

export const changeMenuAvailability = async (id: string, action: MenuAvailabilityAction): Promise<MenuItem> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error(
            "Unable to verify your session."
        );
    }

    const requestBody: MenuAvailabilityInput = {action};

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu-items/${id}/availability`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify(requestBody),
    });

    const result: MenuItemResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new Error(
            result.message ||
            "Failed to update menu availability."
        );
    }

    return result.data;
};