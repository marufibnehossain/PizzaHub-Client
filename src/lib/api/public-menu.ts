import type { PublicMenuFilters, PublicMenuItem, PublicMenuItemResponse, PublicMenuItemsResponse } from "../../types/menu";

export class PublicMenuRequestError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);
        this.name = "PublicMenuRequestError";
        this.status = status;
    }
}

export const getPublicMenuItems = async (filters: Partial<PublicMenuFilters> = {}): Promise<PublicMenuItem[]> => {
    const params = new URLSearchParams();

    if (filters.search?.trim()) {
        params.set("search", filters.search.trim());
    }

    if (filters.category && filters.category !== "all") {
        params.set("category", filters.category);
    }

    if (filters.location?.trim()) {
        params.set("location", filters.location.trim());
    }

    if (filters.sort) {
        params.set("sort", filters.sort);
    }

    const queryString = params.toString();

    const url = `${process.env.NEXT_PUBLIC_API_URL}/menu-items`;

    const response = await fetch(
        queryString ? `${url}?${queryString}` : url, {
            method: "GET",
            cache: "no-store",
        }
    );

    const result: PublicMenuItemsResponse = await response.json();

    if (!response.ok || !result.success || !Array.isArray(result.data)) {
        throw new Error(result.message || "Failed to retrieve menu items.");
    }

    return result.data;
};

export const getPublicMenuItem = async (id: string): Promise<PublicMenuItem> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu-items/${encodeURIComponent(id)}`, {
            method: "GET",
            cache: "no-store",
        }
    );

    const result: PublicMenuItemResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new PublicMenuRequestError(result.message || "Failed to retrieve menu item.", response.status);
    }

    return result.data;
};

export const getFeaturedMenuItems = async (): Promise<PublicMenuItem[]> => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/menu-items/featured`, { cache: "no-store" });
    const result: { success: boolean; message: string; data: PublicMenuItem[] } = await response.json();
    if (!response.ok || !result.success || !Array.isArray(result.data)) {
        throw new Error(result.message || "Failed to retrieve featured menu items.");
    }
    return result.data;
};