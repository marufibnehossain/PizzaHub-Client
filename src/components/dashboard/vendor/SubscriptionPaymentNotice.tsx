import Link from "next/link";
import { CheckCircle2, Clock, Info, AlertCircle, RefreshCw, LoaderCircle } from "lucide-react";
import { Button } from "../../ui/button";
import { formatDate, formatSubscriptionPrice } from "../../../lib/format";
import type { PaymentStatusInfo } from "../../../types/subscription";

interface SubscriptionPaymentNoticeProps {
    payment: string;
    paymentStatus: PaymentStatusInfo | null;
    paymentError: string;
    isChecking: boolean;
    onRefresh: () => void;
}

export default function SubscriptionPaymentNotice({ payment, paymentStatus, paymentError, isChecking, onRefresh }: SubscriptionPaymentNoticeProps) {
    if (payment === "cancelled") {
        return (
            <div role="status" className="flex items-start gap-3 rounded-2xl border bg-card p-5">
                <Info className="mt-0.5 size-6 shrink-0 text-info" />
                <div className="min-w-0 space-y-2">
                    <h2 className="font-heading font-semibold">Checkout closed</h2>
                    <p className="text-sm text-muted-foreground">You returned from Stripe Checkout. Check your current membership before attempting another payment.</p>
                    <Link href="/dashboard/vendor/subscription" className="text-sm font-medium text-primary hover:underline">Dismiss message</Link>
                </div>
            </div>
        );
    }
    if (payment !== "success") return null;
    if (paymentStatus?.status === "confirmed" && paymentStatus.transaction && !paymentError && !isChecking) {
        const { amount, currency, durationDays, subscriptionExpiresAt } = paymentStatus.transaction;
        return (
            <div role="status" className="flex items-start gap-3 rounded-2xl border border-success/20 bg-success/5 p-5">
                <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-success" />
                <div className="min-w-0 space-y-2">
                    <h2 className="font-heading text-lg font-semibold text-success">Payment verified successfully</h2>
                    <p className="text-sm text-muted-foreground">Your purchase of {durationDays} days of Premium access has been verified.</p>
                    <p className="text-sm font-medium">Payment amount: {formatSubscriptionPrice(amount, currency)}</p>
                    <p className="text-sm font-medium">Purchased access ends: {formatDate(subscriptionExpiresAt)}</p>
                    <Link href="/dashboard/vendor/subscription" className="inline-block text-sm font-medium text-primary hover:underline">Dismiss message</Link>
                </div>
            </div>
        );
    }
    return (
        <div role={paymentError ? "alert" : "status"} className={`flex items-start gap-3 rounded-2xl border p-5 ${paymentError ? "border-destructive/20 bg-destructive/5" : "border-warning/20 bg-warning/5"}`}>
            {paymentError ? <AlertCircle className="mt-0.5 size-6 shrink-0 text-destructive" /> : <Clock className="mt-0.5 size-6 shrink-0 text-warning" />}
            <div className="min-w-0 flex-1 space-y-3">
                <div>
                    <h2 className="font-heading font-semibold">{paymentError ? "Unable to verify payment" : isChecking ? "Checking payment status" : "Payment verification pending"}</h2>
                    <p className="mt-1 wrap-break-word text-sm text-muted-foreground">{paymentError || "We have not yet confirmed fulfillment of this payment. Please check its status before attempting another purchase."}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <Button type="button" variant="outline" size="sm" disabled={isChecking} onClick={onRefresh} className="cursor-pointer rounded-full">
                        {isChecking ? <LoaderCircle className="size-4 animate-spin" /> : <RefreshCw className="size-4" />}
                        {isChecking ? "Checking..." : "Check payment status"}
                    </Button>
                    <Link href="/dashboard/vendor/subscription" className="text-sm text-muted-foreground hover:underline">Return to subscription</Link>
                </div>
            </div>
        </div>
    );
}