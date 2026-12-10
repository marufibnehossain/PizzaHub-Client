"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, ShoppingBag, SearchX, RefreshCw, ArrowUpRight } from "lucide-react";
import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";
import OrderStatisticsCards from "../../shared/OrderStatisticsCards";
import OrderFilters from "../../shared/OrderFilters";
import CustomerOrdersTable from "./CustomerOrdersTable";
import CustomerOrderCards from "./CustomerOrderCards";
import { getMyOrders, cancelOrder } from "../../../lib/api/order";
import type { Order, OrderStatusFilter } from "../../../types/order";
import { toast } from "sonner";
import CancelOrderDialog from "./CancelOrderDialog";

export default function CustomerOrdersList() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [search, setSearch] = useState<string>("");
    const [status, setStatus] = useState<OrderStatusFilter>("all");
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [refreshCount, setRefreshCount] = useState<number>(0);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [isCancelling, setIsCancelling] = useState<boolean>(false);
    const [cancellationError, setCancellationError] = useState<string>("");

    useEffect(() => {
        let ignore = false;

        const fetchOrders = async (): Promise<void> => {
            try {
                const result = await getMyOrders();
                if (!ignore) setOrders(result);
            } catch (error: unknown) {
                if (!ignore) {
                    setErrorMessage(error instanceof Error ? error.message : "Failed to retrieve your orders.");
                }
            } finally {
                if (!ignore) setIsLoading(false);
            }
        };

        void fetchOrders();

        return () => {
            ignore = true;
        };
    }, [refreshCount]);

    const handleRefresh = (): void => {
        if (isLoading || isCancelling) return;

        setSelectedOrder(null);
        setCancellationError("");
        setIsLoading(true);
        setErrorMessage("");
        setRefreshCount((previousCount) => previousCount + 1);
    };

    const handleCancelRequest = (order: Order): void => {
        if (isCancelling || selectedOrder || order.status !== "pending") return;

        setCancellationError("");
        setSelectedOrder(order);
    };

    const handleCloseCancelDialog = (): void => {
        if (isCancelling) return;

        if (cancellationError) {
            handleRefresh();
            return;
        }

        setSelectedOrder(null);
        setCancellationError("");
    };

    const handleConfirmCancellation = async (): Promise<void> => {
        if (!selectedOrder || isCancelling || cancellationError || selectedOrder.status !== "pending") return;

        setIsCancelling(true);
        setCancellationError("");

        try {
            const updatedOrder = await cancelOrder(selectedOrder._id);

            setOrders((previousOrders) => previousOrders.map((order) =>
                order._id === updatedOrder._id ? updatedOrder : order
            ));

            setSelectedOrder(null);
            toast.success("Order cancelled successfully.");
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Failed to cancel the order.";
            setCancellationError(message);
            toast.error(message);
        } finally {
            setIsCancelling(false);
        }
    };

    const handleClearFilters = (): void => {
        setSearch("");
        setStatus("all");
    };

    const searchValue = search.trim().toLowerCase();

    const filteredOrders = orders.filter((order) => {
        const matchesSearch =
            order.product.itemName.toLowerCase().includes(searchValue) ||
            order.vendor.displayName.toLowerCase().includes(searchValue) ||
            order._id.toLowerCase().includes(searchValue);

        const matchesStatus = status === "all" || order.status === status;

        return matchesSearch && matchesStatus;
    });

    if (isLoading) {
        return (
            <div role="status" aria-label="Loading your orders" className="space-y-6">
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div key={index} className="space-y-4 rounded-2xl border bg-card p-5">
                            <Skeleton className="size-11 rounded-xl" />
                            <Skeleton className="h-8 w-12" />
                            <Skeleton className="h-4 w-24" />
                        </div>
                    ))}
                </div>
                <Skeleton className="h-20 w-full rounded-2xl" />
                <div className="space-y-3 rounded-2xl border bg-card p-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <Skeleton key={index} className="h-20 w-full rounded-xl" />
                    ))}
                </div>
            </div>
        );
    }

    if (errorMessage) {
        return (
            <div role="alert" className="flex min-h-80 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10">
                    <AlertCircle className="size-8 text-destructive" />
                </div>
                <h2 className="mt-5 font-heading text-xl font-semibold">Unable to load your orders</h2>
                <p className="mt-2 max-w-md wrap-break-word text-sm text-muted-foreground">{errorMessage}</p>
                <Button type="button" disabled={isCancelling} onClick={handleRefresh} className="mt-5 cursor-pointer rounded-full px-6">
                    <RefreshCw className="size-4" />
                    Try again
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <OrderStatisticsCards orders={orders} />

            <OrderFilters search={search} status={status} searchPlaceholder="Search product, vendor or order ID..." onSearchChange={setSearch} onStatusChange={setStatus} onClear={handleClearFilters} />

            <div className="flex flex-wrap items-center justify-between gap-3">
                <p aria-live="polite" className="text-sm text-muted-foreground">Showing {filteredOrders.length} of {orders.length} orders</p>
                <Button type="button" variant="outline" size="sm" onClick={handleRefresh} className="cursor-pointer rounded-full">
                    <RefreshCw className="size-4" />
                    Refresh orders
                </Button>
            </div>

            {orders.length === 0 ? (
                <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                    <div className="flex size-20 items-center justify-center rounded-full bg-primary/10">
                        <ShoppingBag className="size-10 text-primary" />
                    </div>
                    <h2 className="mt-5 font-heading text-2xl font-semibold">No orders yet</h2>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">Your order history will appear here after you place your first order.</p>
                    <Link href="/menu" className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                        Explore menu
                        <ArrowUpRight className="size-4" />
                    </Link>
                </div>
            ) : filteredOrders.length === 0 ? (
                <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                    <SearchX className="size-12 text-muted-foreground" />
                    <h2 className="mt-5 font-heading text-xl font-semibold">No matching orders</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Try a different search or change your selected status.</p>
                    <Button type="button" variant="outline" onClick={handleClearFilters} className="mt-5 cursor-pointer rounded-full">Clear filters</Button>
                </div>
            ) : (
                <>
                    <CustomerOrdersTable orders={filteredOrders} onCancel={handleCancelRequest} actionsDisabled={isCancelling} />
                    <CustomerOrderCards orders={filteredOrders} onCancel={handleCancelRequest} actionsDisabled={isCancelling} />
                </>
            )}
            <CancelOrderDialog order={selectedOrder} isCancelling={isCancelling} errorMessage={cancellationError} onClose={handleCloseCancelDialog} onConfirm={handleConfirmCancellation} onRefresh={handleRefresh} />
        </div>
    );
}