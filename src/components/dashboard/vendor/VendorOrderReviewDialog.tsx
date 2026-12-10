"use client";

import { CheckCircle2, XCircle, LoaderCircle, AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "../../ui/button";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter } from "../../ui/alert-dialog";
import { formatPrice, formatDeliveryDate } from "../../../lib/format";
import type { SelectedOrderReview } from "../../../types/order";

interface VendorOrderReviewDialogProps {
    selection: SelectedOrderReview | null;
    isProcessing: boolean;
    errorMessage: string;
    onClose: () => void;
    onConfirm: () => void;
    onRefresh: () => void;
}

export default function VendorOrderReviewDialog({ selection, isProcessing, errorMessage, onClose, onConfirm, onRefresh }: VendorOrderReviewDialogProps) {
    if (!selection) return null;

    const { order, action } = selection;
    const isAccepting = action === "accept";
    const ActionIcon = isAccepting ? CheckCircle2 : XCircle;

    return (
        <AlertDialog open={true} onOpenChange={(open) => {
            if (!open && !isProcessing) onClose();
        }}>
            <AlertDialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl sm:max-w-md">
                <AlertDialogHeader>
                    <div className={`mb-2 flex size-12 items-center justify-center rounded-xl ${isAccepting ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
                        <ActionIcon className="size-6" />
                    </div>
                    <AlertDialogTitle className="font-heading text-xl">{isAccepting ? "Accept this order?" : "Reject this order?"}</AlertDialogTitle>
                    <AlertDialogDescription>
                        {isAccepting ? "Confirm that you can fulfil this customer's order. The customer will see the accepted status." : "This order will be marked as rejected. The customer will be able to see your decision."} This action cannot be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <div className="space-y-3 rounded-xl bg-secondary p-4">
                    <div>
                        <p className="text-xs text-muted-foreground">Product</p>
                        <p className="mt-1 wrap-break-word font-medium">{order.product.itemName}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Customer</p>
                        <p className="mt-1 wrap-break-word text-sm font-medium">{order.customer.name}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">Delivery address</p>
                        <p className="mt-1 wrap-break-word text-sm">{order.deliveryAddress}</p>
                    </div>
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
                            <RefreshCw className="size-4" />
                            Refresh orders
                        </Button>
                    </div>
                )}

                <AlertDialogFooter className="gap-2">
                    <Button type="button" variant="outline" disabled={isProcessing} onClick={onClose} className="cursor-pointer rounded-full">
                        Go back
                    </Button>
                    <Button type="button" variant={isAccepting ? "default" : "destructive"} disabled={isProcessing || Boolean(errorMessage)} onClick={onConfirm} className="cursor-pointer rounded-full">
                        {isProcessing ? <LoaderCircle className="size-4 animate-spin" /> : <ActionIcon className="size-4" />}
                        {isProcessing ? "Processing..." : isAccepting ? "Accept order" : "Reject order"}
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}