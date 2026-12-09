import type { OrderStatus } from "../types/order";

export const ORDER_STATUSES: OrderStatus[] = ["pending", "accepted", "rejected", "cancelled"];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
    pending: "Pending",
    accepted: "Accepted",
    rejected: "Rejected",
    cancelled: "Cancelled",
};