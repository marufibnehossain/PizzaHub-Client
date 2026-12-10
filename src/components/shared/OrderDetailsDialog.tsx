"use client";

import { Eye, CalendarDays, MapPin, MessageSquare, Store, UserRound } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import MenuItemThumbnail from "./MenuItemThumbnail";
import OrderStatusBadge from "./OrderStatusBadge";
import { formatPrice, formatDate, formatDeliveryDate } from "../../lib/format";
import type { Order } from "../../types/order";
import OrderStatusTimeline from "./OrderStatusTimeline";

interface OrderDetailsDialogProps {
    order: Order;
}

export default function OrderDetailsDialog({ order }: OrderDetailsDialogProps) {
    return (
        <Dialog>
            <DialogTrigger render={<Button type="button" variant="outline" size="sm" className="cursor-pointer rounded-full" />}>
                <Eye className="size-4" />
                View details
            </DialogTrigger>
            <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-2xl sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="font-heading text-2xl">Order details</DialogTitle>
                    <DialogDescription>Placed on {formatDate(order.createdAt)}</DialogDescription>
                </DialogHeader>

                <div className="flex items-center gap-4 rounded-2xl bg-secondary p-4">
                    <MenuItemThumbnail src={order.product.image || undefined} alt={order.product.itemName} className="size-20" sizes="80px" />
                    <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-xs text-muted-foreground">{order.product.category}</p>
                        <h3 className="wrap-break-word font-heading text-lg font-semibold">{order.product.itemName}</h3>
                        <p className="font-heading text-xl font-semibold">{formatPrice(order.product.price)}</p>
                        <OrderStatusBadge status={order.status} />
                        <OrderStatusTimeline order={order} />
                    </div>
                </div>

                <div className="space-y-4 rounded-2xl border p-4">
                    <div className="flex items-start gap-3">
                        <Store className="mt-0.5 size-5 shrink-0 text-primary" />
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">Vendor</p>
                            <p className="mt-1 wrap-break-word text-sm font-medium">{order.vendor.displayName}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <UserRound className="mt-0.5 size-5 shrink-0 text-primary" />
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">Customer</p>
                            <p className="mt-1 wrap-break-word text-sm font-medium">{order.customer.name}</p>
                            <p className="wrap-break-word text-xs text-muted-foreground">{order.customer.email}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <CalendarDays className="mt-0.5 size-5 shrink-0 text-primary" />
                        <div>
                            <p className="text-xs text-muted-foreground">Delivery date</p>
                            <p className="mt-1 text-sm font-medium">{formatDeliveryDate(order.deliveryDate)}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">Delivery address</p>
                            <p className="mt-1 whitespace-pre-wrap wrap-break-word text-sm">{order.deliveryAddress}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <MessageSquare className="mt-0.5 size-5 shrink-0 text-primary" />
                        <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">Customer message</p>
                            <p className="mt-1 whitespace-pre-wrap wrap-break-word text-sm">{order.message || "No additional message."}</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-3 rounded-xl bg-muted p-4">
                    <div>
                        <p className="text-xs text-muted-foreground">Order ID</p>
                        <p className="mt-1 break-all font-mono text-xs">{order._id}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Last updated</p>
                        <p className="mt-1 text-sm">{formatDate(order.updatedAt)}</p>
                    </div>
                </div>
                <div className="flex items-center justify-between gap-3 border-t pt-4">
                    <p className="text-sm font-medium">Order total</p>
                    <p className="font-heading text-2xl font-semibold">{formatPrice(order.product.price)}</p>
                </div>
            </DialogContent>
        </Dialog>
    );
}