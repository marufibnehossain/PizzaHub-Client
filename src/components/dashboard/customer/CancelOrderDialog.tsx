"use client";

import { Ban, LoaderCircle, AlertCircle } from "lucide-react";
import { Button } from "../../ui/button";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter } from "../../ui/alert-dialog";
import { formatPrice, formatDeliveryDate } from "../../../lib/format";
import type { Order } from "../../../types/order";

interface CancelOrderDialogProps {
    order: Order | null;
    isCancelling: boolean;
    errorMessage: string;
    onClose: () => void;
    onConfirm: () => void;
    onRefresh: () => void;
}

export default function CancelOrderDialog({ order, isCancelling, errorMessage, onClose, onConfirm, onRefresh }: CancelOrderDialogProps) {
    if (!order) return null;

    return (
        <AlertDialog open={true} onOpenChange={(open) => {
            if (!open && !isCancelling) onClose();
        }}>
            <AlertDialogContent className="rounded-2xl sm:max-w-md">
                <AlertDialogHeader>
                    <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-destructive/10">
                        <Ban className="size-6 text-destructive" />
                    </div>
                    <AlertDialogTitle className="font-heading text-xl">Cancel this order?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. The vendor will no longer be able to accept this order after cancellation.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <div className="space-y-2 rounded-xl bg-secondary p-4">
                    <p className="wrap-break-word font-medium">{order.product.itemName}</p>
                    <p className="text-sm text-muted-foreground">{order.vendor.displayName}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3">
                        <p className="text-sm text-muted-foreground">{formatDeliveryDate(order.deliveryDate)}</p>
                        <p className="font-heading text-lg font-semibold">{formatPrice(order.product.price)}</p>
                    </div>
                </div>

                {errorMessage && (
                    <div role="alert" className="space-y-3 rounded-xl bg-destructive/10 p-3">
                        <div className="flex items-start gap-2 text-sm text-destructive">
                            <AlertCircle className="mt-0.5 size-4 shrink-0" />
                            <p>{errorMessage}</p>
                        </div>
                        <Button type="button" variant="outline" onClick={onRefresh} className="w-full cursor-pointer rounded-full">
                            Refresh orders
                        </Button>
                    </div>
                )}

                <AlertDialogFooter className="gap-2">
                    <Button type="button" variant="outline" disabled={isCancelling} onClick={onClose} className="cursor-pointer rounded-full">
                        Keep order
                    </Button>
                    <Button type="button" variant="destructive" disabled={isCancelling || Boolean(errorMessage)} onClick={onConfirm} className="cursor-pointer rounded-full">
                        {isCancelling ? <LoaderCircle className="size-4 animate-spin" /> : <Ban className="size-4" />}
                        {isCancelling ? "Cancelling..." : "Cancel order"}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}