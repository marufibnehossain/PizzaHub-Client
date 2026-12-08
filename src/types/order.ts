import type { MenuCategory } from "./menu";

export type OrderStatus = "pending" | "accepted" | "rejected" | "cancelled";

export interface OrderProduct {
    itemName: string;
    category: MenuCategory;
    price: number;
    image: string | null;
}

export interface OrderCustomer {
    name: string;
    email: string;
}

export interface OrderVendor {
    displayName: string;
}

export interface Order {
    _id: string;
    customerId: string;
    vendorId: string;
    menuItemId: string;
    product: OrderProduct;
    customer: OrderCustomer;
    vendor: OrderVendor;
    deliveryDate: string;
    deliveryAddress: string;
    message: string;
    status: OrderStatus;
    createdAt: string;
    updatedAt: string;
}

export interface CreateOrderInput {
    menuItemId: string;
    deliveryDate: string;
    deliveryAddress: string;
    message: string;
}

export interface OrderResponse {
    success: boolean;
    message: string;
    data?: Order;
}