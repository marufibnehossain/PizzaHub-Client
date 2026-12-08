import { authClient } from "../auth-client";
import type { CreateOrderInput, Order, OrderResponse } from "../../types/order";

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