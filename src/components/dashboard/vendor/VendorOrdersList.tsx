"use client";

import { useEffect, useState } from "react";
import { AlertCircle, ShoppingBag, SearchX, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";
import OrderStatisticsCards from "../../shared/OrderStatisticsCards";
import OrderFilters from "../../shared/OrderFilters";
import VendorOrdersTable from "./VendorOrdersTable";
import VendorOrderCards from "./VendorOrderCards";
import VendorOrderReviewDialog from "./VendorOrderReviewDialog";
import { getVendorOrders, reviewOrder } from "../../../lib/api/order";
import type { Order, OrderStatusFilter, OrderReviewAction, SelectedOrderReview } from "../../../types/order";

export default function VendorOrdersList() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [search, setSearch] = useState<string>("");
    const [status, setStatus] = useState<OrderStatusFilter>("all");
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [refreshCount, setRefreshCount] = useState<number>(0);
    const [selection, setSelection] = useState<SelectedOrderReview | null>(null);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);
    const [reviewError, setReviewError] = useState<string>("");

    useEffect(() => {
        let ignore = false;

        const fetchOrders = async (): Promise<void> => {
            try {
                const result = await getVendorOrders();
                if (!ignore) setOrders(result);
            } catch (error: unknown) {
                if (!ignore) setErrorMessage(error instanceof Error ? error.message : "Failed to retrieve received orders.");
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
        if (isLoading || isProcessing) return;

        setSelection(null);
        setReviewError("");
        setErrorMessage("");
        setIsLoading(true);
        setRefreshCount((previousCount) => previousCount + 1);
    };

    const handleClearFilters = (): void => {
        setSearch("");
        setStatus("all");
    };

    const handleReviewRequest = (order: Order, action: OrderReviewAction): void => {
        if (isProcessing || selection || order.status !== "pending") return;

        setReviewError("");
        setSelection({ order, action });
    };

    const handleCloseReviewDialog = (): void => {
        if (isProcessing) return;

        if (reviewError) {
            handleRefresh();
            return;
        }

        setSelection(null);
        setReviewError("");
    };

    const handleConfirmReview = async (): Promise<void> => {
        if (!selection || isProcessing || reviewError || selection.order.status !== "pending") return;

        setIsProcessing(true);
        setReviewError("");

        try {
            const updatedOrder = await reviewOrder(selection.order._id, { action: selection.action });
            setOrders((previousOrders) => previousOrders.map((order) => order._id === updatedOrder._id ? updatedOrder : order));
            setSelection(null);
            toast.success(selection.action === "accept" ? "Order accepted successfully." : "Order rejected successfully.");
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Failed to update the order.";
            setReviewError(message);
            toast.error(message);
        } finally {
            setIsProcessing(false);
        }
    };

    const searchValue = search.trim().toLowerCase().replace(/^#/, "");

    const filteredOrders = orders.filter((order) => {
        const matchesSearch = order.product.itemName.toLowerCase().includes(searchValue) || order.customer.name.toLowerCase().includes(searchValue) || order.customer.email.toLowerCase().includes(searchValue) || order._id.toLowerCase().includes(searchValue);
        const matchesStatus = status === "all" || order.status === status;
        return matchesSearch && matchesStatus;
    });

    if (isLoading) {
        return (
            <div role="status" aria-label="Loading received orders" className="space-y-6">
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
                <h2 className="mt-5 font-heading text-xl font-semibold">Unable to load received orders</h2>
                <p className="mt-2 max-w-md wrap-break-word text-sm text-muted-foreground">{errorMessage}</p>
                <Button type="button" onClick={handleRefresh} className="mt-5 cursor-pointer rounded-full px-6">
                    <RefreshCw className="size-4" />
                    Try again
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <OrderStatisticsCards orders={orders} />
            <OrderFilters search={search} status={status} searchPlaceholder="Search customer, product or order ID..." onSearchChange={setSearch} onStatusChange={setStatus} onClear={handleClearFilters} />

            <div className="flex flex-wrap items-center justify-between gap-3">
                <p aria-live="polite" className="text-sm text-muted-foreground">Showing {filteredOrders.length} of {orders.length} orders</p>
                <Button type="button" variant="outline" size="sm" disabled={isProcessing} onClick={handleRefresh} className="cursor-pointer rounded-full">
                    <RefreshCw className="size-4" />
                    Refresh orders
                </Button>
            </div>

            {orders.length === 0 ? (
                <div className="flex min-h-80 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                    <div className="flex size-20 items-center justify-center rounded-full bg-primary/10">
                        <ShoppingBag className="size-10 text-primary" />
                    </div>
                    <h2 className="mt-5 font-heading text-2xl font-semibold">No received orders yet</h2>
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">Orders will appear here when customers place orders for your approved menu items.</p>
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
                    <VendorOrdersTable orders={filteredOrders} actionsDisabled={isProcessing} onReview={handleReviewRequest} />
                    <VendorOrderCards orders={filteredOrders} actionsDisabled={isProcessing} onReview={handleReviewRequest} />
                </>
            )}

            <VendorOrderReviewDialog selection={selection} isProcessing={isProcessing} errorMessage={reviewError} onClose={handleCloseReviewDialog} onConfirm={handleConfirmReview} onRefresh={handleRefresh} />
        </div>
    );
}