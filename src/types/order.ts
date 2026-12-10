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
    expectedPrice: number;
}

export interface OrderResponse {
    success: boolean;
    message: string;
    data?: Order;
}

export interface OrderFormValues {
    deliveryDate: string;
    deliveryAddress: string;
    message: string;
}

export interface OrderFormCustomer {
    id: string;
    name: string;
    email: string;
}

export interface OrdersResponse {
    success: boolean;
    message: string;
    data: Order[];
}

export type OrderStatusFilter = OrderStatus | "all";

export interface OrderStatistics {
    total: number;
    pending: number;
    accepted: number;
    rejected: number;
    cancelled: number;
}

export interface OrderTimelineStep {
    title: string;
    description: string;
    date?: string;
    state: "completed" | "current" | "upcoming";
}

export type OrderReviewAction = "accept" | "reject";

export interface OrderReviewInput {
    action: OrderReviewAction;
}

export interface SelectedOrderReview {
    order: Order;
    action: OrderReviewAction;
}