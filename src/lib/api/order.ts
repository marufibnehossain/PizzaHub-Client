import { authClient } from "../auth-client";
import type { CreateOrderInput, Order, OrderResponse, OrdersResponse, OrderReviewInput } from "../../types/order";

export const createOrder = async (order: CreateOrderInput): Promise<Order> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Please sign in to place an order.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${data.token}`,
            },
            body: JSON.stringify(order),
        }
    );

    const result: OrderResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to place order.");
    }

    return result.data;
};

export const getMyOrders = async (): Promise<Order[]> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Please sign in to view your orders.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/my-orders`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${data.token}`,
        },
        cache: "no-store",
    });

    const result: OrdersResponse = await response.json();

    if (!response.ok || !result.success || !Array.isArray(result.data)) {
        throw new Error(result.message || "Failed to retrieve your orders.");
    }

    return result.data;
};

export const cancelOrder = async (id: string): Promise<Order> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Please sign in to cancel your order.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${encodeURIComponent(id)}/cancel`, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${data.token}`,
        },
    });

    const result: OrderResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to cancel the order.");
    }

    return result.data;
};

export const getVendorOrders = async (): Promise<Order[]> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Please sign in to view received orders.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/vendor-orders`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${data.token}`,
        },
        cache: "no-store",
    });

    const result: OrdersResponse = await response.json();

    if (!response.ok || !result.success || !Array.isArray(result.data)) {
        throw new Error(result.message || "Failed to retrieve received orders.");
    }

    return result.data;
};

export const reviewOrder = async (id: string, input: OrderReviewInput): Promise<Order> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Please sign in to manage orders.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${encodeURIComponent(id)}/review`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify(input),
    });

    const result: OrderResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to update the order.");
    }

    return result.data;
};