import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import OrderStatusBadge from "../../shared/OrderStatusBadge";
import { formatDate, formatPrice } from "../../../lib/format";
import type { Order } from "../../../types/order";

interface DashboardRecentOrdersProps {
    orders: Order[];
    href: string;
}

export default function DashboardRecentOrders({ orders, href }: DashboardRecentOrdersProps) {
    const recentOrders = orders.slice(0, 5);
    return (
        <section className="min-w-0 rounded-2xl border bg-card p-4 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <h2 className="font-heading text-xl font-semibold">Recent orders</h2>
                    <p className="mt-1 text-sm text-muted-foreground">Your latest order activity.</p>
                </div>
                <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">View all <ArrowUpRight className="size-4" /></Link>
            </div>
            {recentOrders.length > 0 ? (
                <div className="mt-4 divide-y">
                    {recentOrders.map((order) => (
                        <div key={order._id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                            <div className="flex min-w-0 flex-1 items-center gap-3">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-muted-foreground"><ShoppingBag className="size-5" /></div>
                                <div className="min-w-0">
                                    <p className="wrap-break-word text-sm font-medium">{order.product.itemName}</p>
                                    <p className="mt-1 text-xs text-muted-foreground">{formatDate(order.createdAt)} · {formatPrice(order.product.price)}</p>
                                </div>
                            </div>
                            <OrderStatusBadge status={order.status} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex min-h-52 flex-col items-center justify-center gap-3 text-center">
                    <ShoppingBag className="size-10 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">No orders have been placed yet.</p>
                </div>
            )}
        </section>
    );
}