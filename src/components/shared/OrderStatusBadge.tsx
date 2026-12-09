import { ORDER_STATUS_LABELS } from "../../constants/order";
import type { OrderStatus } from "../../types/order";

interface OrderStatusBadgeProps {
    status: OrderStatus;
}

const STATUS_STYLES: Record<OrderStatus, string> = {
    pending: "bg-warning/10 text-warning",
    accepted: "bg-success/10 text-success",
    rejected: "bg-destructive/10 text-destructive",
    cancelled: "bg-muted text-muted-foreground",
};

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
    return (
        <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[status]}`}>
            <span className="size-1.5 rounded-full bg-current" />
            {ORDER_STATUS_LABELS[status]}
        </span>
    );
}