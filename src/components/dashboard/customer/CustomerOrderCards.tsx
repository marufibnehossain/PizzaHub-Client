import { CalendarDays, Clock } from "lucide-react";
import MenuItemThumbnail from "../../shared/MenuItemThumbnail";
import OrderStatusBadge from "../../shared/OrderStatusBadge";
import OrderDetailsDialog from "../../shared/OrderDetailsDialog";
import { formatPrice, formatDate, formatDeliveryDate } from "../../../lib/format";
import type { Order } from "../../../types/order";

interface CustomerOrderCardsProps {
    orders: Order[];
}

export default function CustomerOrderCards({ orders }: CustomerOrderCardsProps) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
            {orders.map((order) => (
                <article key={order._id} className="flex min-w-0 flex-col gap-4 rounded-2xl border bg-card p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-xs text-muted-foreground">#{order._id.slice(-8).toUpperCase()}</p>
                        <OrderStatusBadge status={order.status} />
                    </div>
                    <div className="flex items-center gap-3">
                        <MenuItemThumbnail src={order.product.image || undefined} alt={order.product.itemName} className="size-20" sizes="80px" />
                        <div className="min-w-0 space-y-1">
                            <h3 className="wrap-break-word font-heading text-lg font-semibold">{order.product.itemName}</h3>
                            <p className="wrap-break-word text-xs text-muted-foreground">{order.vendor.displayName}</p>
                            <p className="font-heading text-xl font-semibold">{formatPrice(order.product.price)}</p>
                        </div>
                    </div>
                    <div className="space-y-3 rounded-xl bg-muted p-3">
                        <div className="flex items-center gap-3">
                            <Clock className="size-4 shrink-0 text-muted-foreground" />
                            <div>
                                <p className="text-xs text-muted-foreground">Ordered on</p>
                                <p className="text-sm font-medium">{formatDate(order.createdAt)}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <CalendarDays className="size-4 shrink-0 text-primary" />
                            <div>
                                <p className="text-xs text-muted-foreground">Delivery date</p>
                                <p className="text-sm font-medium">{formatDeliveryDate(order.deliveryDate)}</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-auto flex justify-end border-t pt-3">
                        <OrderDetailsDialog order={order} />
                    </div>
                </article>
            ))}
        </div>
    );
}