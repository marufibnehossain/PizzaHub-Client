import { CalendarDays, Clock, UserRound } from "lucide-react";
import MenuItemThumbnail from "../../shared/MenuItemThumbnail";
import OrderStatusBadge from "../../shared/OrderStatusBadge";
import VendorOrderActions from "./VendorOrderActions";
import { formatPrice, formatDate, formatDeliveryDate } from "../../../lib/format";
import type { Order, OrderReviewAction } from "../../../types/order";

interface VendorOrderCardsProps {
    orders: Order[];
    actionsDisabled: boolean;
    onReview: (order: Order, action: OrderReviewAction) => void;
}

export default function VendorOrderCards({ orders, actionsDisabled, onReview }: VendorOrderCardsProps) {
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
                            <p className="wrap-break-word text-xs text-muted-foreground">{order.product.category}</p>
                            <p className="font-heading text-xl font-semibold">{formatPrice(order.product.price)}</p>
                        </div>
                    </div>
                    <div className="space-y-3 rounded-xl bg-muted p-3">
                        <div className="flex items-start gap-3">
                            <UserRound className="mt-0.5 size-4 shrink-0 text-primary" />
                            <div className="min-w-0">
                                <p className="text-xs text-muted-foreground">Customer</p>
                                <p className="wrap-break-word text-sm font-medium">{order.customer.name}</p>
                                <p className="wrap-break-word text-xs text-muted-foreground">{order.customer.email}</p>
                            </div>
                        </div>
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
                    <div className="mt-auto border-t pt-3">
                        <VendorOrderActions order={order} disabled={actionsDisabled} onReview={onReview} />
                    </div>
                </article>
            ))}
        </div>
    );
}