"use client";

import { useEffect, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";
import SubscriptionOverview from "./SubscriptionOverview";
import SubscriptionPlanCards from "./SubscriptionPlanCards";
import SubscriptionPaymentNotice from "./SubscriptionPaymentNotice";
import { getVendorSubscription, createCheckoutSession, getSubscriptionPaymentStatus } from "../../../lib/api/subscription";
import type { SubscriptionInfo, PaymentStatusInfo } from "../../../types/subscription";

interface VendorSubscriptionDashboardProps {
    payment: string;
    sessionId: string;
}

export default function VendorSubscriptionDashboard({ payment, sessionId }: VendorSubscriptionDashboardProps) {
    const [subscription, setSubscription] = useState<SubscriptionInfo | null>(null);
    const [paymentStatus, setPaymentStatus] = useState<PaymentStatusInfo | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isCheckingOut, setIsCheckingOut] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [paymentError, setPaymentError] = useState<string>("");
    const [refreshCount, setRefreshCount] = useState<number>(0);

    useEffect(() => {
        let ignore = false;
        const loadSubscription = async (): Promise<void> => {
            let verifiedPayment: PaymentStatusInfo | null = null;
            let verificationError = "";
            if (payment === "success") {
                try {
                    if (!sessionId) throw new Error("The checkout session ID is missing.");
                    verifiedPayment = await getSubscriptionPaymentStatus(sessionId);
                } catch (error: unknown) {
                    verificationError = error instanceof Error ? error.message : "Unable to verify payment status.";
                }
            }
            try {
                const result = await getVendorSubscription();
                if (!ignore) {
                    setSubscription(result);
                    setPaymentStatus(verifiedPayment);
                    setPaymentError(verificationError);
                }
            } catch (error: unknown) {
                if (!ignore) setErrorMessage(error instanceof Error ? error.message : "Unable to retrieve subscription information.");
            } finally {
                if (!ignore) setIsLoading(false);
            }
        };
        void loadSubscription();
        return () => {
            ignore = true;
        };
    }, [payment, sessionId, refreshCount]);

    const handleRefresh = (): void => {
        if (isLoading || isCheckingOut) return;
        setIsLoading(true);
        setErrorMessage("");
        setPaymentError("");
        setRefreshCount((previousCount) => previousCount + 1);
    };

    const isPaymentUnconfirmed = payment === "success" && (Boolean(paymentError) || paymentStatus?.status !== "confirmed" || !paymentStatus.transaction);

    const handleUpgrade = async (): Promise<void> => {
        if (!subscription || subscription.plan === "premium" || isCheckingOut || isLoading || isPaymentUnconfirmed) return;
        setIsCheckingOut(true);
        try {
            const session = await createCheckoutSession();
            window.location.assign(session.checkoutUrl);
        } catch (error: unknown) {
            toast.error(error instanceof Error ? error.message : "Unable to open Stripe Checkout.");
            setIsCheckingOut(false);
        }
    };

    if (isLoading) {
        return (
            <div role="status" aria-label="Loading subscription information" className="space-y-6">
                <Skeleton className="h-60 w-full rounded-2xl" />
                <Skeleton className="h-8 w-48 rounded-lg" />
                <div className="grid gap-5 lg:grid-cols-2">
                    <Skeleton className="h-96 w-full rounded-2xl" />
                    <Skeleton className="h-96 w-full rounded-2xl" />
                </div>
            </div>
        );
    }

    if (errorMessage || !subscription) {
        return (
            <div role="alert" className="flex min-h-80 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10">
                    <AlertCircle className="size-8 text-destructive" />
                </div>
                <h2 className="mt-5 font-heading text-xl font-semibold">Unable to load subscription</h2>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">{errorMessage || "Subscription information is unavailable."}</p>
                <Button type="button" onClick={handleRefresh} className="mt-5 cursor-pointer rounded-full px-6">
                    <RefreshCw className="size-4" />
                    Try again
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <SubscriptionPaymentNotice payment={payment} paymentStatus={paymentStatus} paymentError={paymentError} isChecking={isLoading} onRefresh={handleRefresh} />
            <div className="flex justify-end">
                <Button type="button" variant="outline" size="sm" disabled={isCheckingOut} onClick={handleRefresh} className="cursor-pointer rounded-full">
                    <RefreshCw className="size-4" />
                    Refresh subscription
                </Button>
            </div>
            <SubscriptionOverview subscription={subscription} />
            <SubscriptionPlanCards subscription={subscription} isCheckingOut={isCheckingOut} upgradeDisabled={isPaymentUnconfirmed} onUpgrade={handleUpgrade} />
        </div>
    );
}