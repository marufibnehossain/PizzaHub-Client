import { ReceiptText } from "lucide-react";
import { Button } from "../../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import TransactionStatusBadge from "../../shared/TransactionStatusBadge";
import { formatDate, formatSubscriptionPrice } from "../../../lib/format";
import type { Transaction } from "../../../types/transaction";

interface TransactionDetailsDialogProps {
    transaction: Transaction;
    onClose: () => void;
}

export default function TransactionDetailsDialog({ transaction, onClose }: TransactionDetailsDialogProps) {
    const details = [
        { label: "Transaction ID", value: transaction._id },
        { label: "Vendor ID", value: transaction.vendorId },
        { label: "Stripe Checkout Session", value: transaction.stripeSessionId },
        { label: "Stripe Payment Intent", value: transaction.paymentIntentId },
    ];
    return (
        <Dialog open onOpenChange={(open) => {
            if (!open) onClose();
        }}>
            <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
                <DialogHeader>
                    <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary"><ReceiptText className="size-6" /></div>
                    <DialogTitle>Transaction details</DialogTitle>
                    <DialogDescription>Verified Premium subscription payment.</DialogDescription>
                </DialogHeader>
                <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted p-4">
                        <div>
                            <p className="text-sm text-muted-foreground">Payment amount</p>
                            <p className="mt-1 font-heading text-3xl font-semibold">{formatSubscriptionPrice(transaction.amount, transaction.currency)}</p>
                        </div>
                        <TransactionStatusBadge />
                    </div>
                    <section className="space-y-2">
                        <h3 className="font-heading font-semibold">Vendor information</h3>
                        <p className="wrap-break-word text-sm font-medium">{transaction.vendorName}</p>
                        <p className="wrap-break-word text-sm text-muted-foreground">{transaction.vendorEmail}</p>
                    </section>
                    <section className="space-y-3 border-t pt-4">
                        <h3 className="font-heading font-semibold">Subscription information</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div><p className="text-muted-foreground">Purchased plan</p><p className="mt-1 font-medium capitalize text-premium">{transaction.plan}</p></div>
                            <div><p className="text-muted-foreground">Duration</p><p className="mt-1 font-medium">{transaction.durationDays} days</p></div>
                            <div><p className="text-muted-foreground">Access starts</p><p className="mt-1 font-medium">{formatDate(transaction.subscriptionStartsAt)}</p></div>
                            <div><p className="text-muted-foreground">Access ends</p><p className="mt-1 font-medium">{formatDate(transaction.subscriptionExpiresAt)}</p></div>
                            <div><p className="text-muted-foreground">Recorded on</p><p className="mt-1 font-medium">{formatDate(transaction.createdAt)}</p></div>
                            <div><p className="text-muted-foreground">Currency</p><p className="mt-1 font-medium uppercase">{transaction.currency}</p></div>
                        </div>
                    </section>
                    <section className="space-y-3 border-t pt-4">
                        <h3 className="font-heading font-semibold">Payment references</h3>
                        {details.map(({ label, value }) => (
                            <div key={label} className="space-y-1">
                                <p className="text-xs text-muted-foreground">{label}</p>
                                <p className="break-all rounded-lg bg-muted p-2 font-mono text-xs">{value}</p>
                            </div>
                        ))}
                    </section>
                </div>
                <DialogFooter>
                    <Button type="button" variant="outline" onClick={onClose} className="cursor-pointer rounded-full">Close</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}