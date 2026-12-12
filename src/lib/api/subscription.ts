import { authClient } from "../auth-client";
import type { SubscriptionInfo, SubscriptionInfoResponse, CheckoutSession, CheckoutSessionResponse, PaymentStatusInfo, PaymentStatusResponse } from "../../types/subscription";

export const getVendorSubscription = async (): Promise<SubscriptionInfo> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Unable to verify your session.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/vendors/me/subscription`,{
        method: "GET",
        headers: {
            Authorization: `Bearer ${data.token}`,
        },
        cache: "no-store",
    });

    const result: SubscriptionInfoResponse = await response.json();

    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Failed to retrieve subscription.");
    }

    return result.data;
};

export const createCheckoutSession = async (): Promise<CheckoutSession> => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Please sign in to purchase Premium.");
    }

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/subscriptions/checkout`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${data.token}`,
        },
    });

    const result: CheckoutSessionResponse = await response.json();

    if (!response.ok || !result.success || !result.data?.checkoutUrl || !result.data.sessionId) {
        throw new Error(result.message || "Failed to create the checkout session.");
    }

    return result.data;
};

export const getSubscriptionPaymentStatus = async (sessionId: string): Promise<PaymentStatusInfo> => {
    const { data, error } = await authClient.token();
    if (error || !data?.token) {
        throw new Error("Please sign in to verify your payment.");
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/subscriptions/payment-status?sessionId=${encodeURIComponent(sessionId)}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${data.token}` },
        cache: "no-store",
    });
    const result: PaymentStatusResponse = await response.json();
    if (!response.ok || !result.success || !result.data) {
        throw new Error(result.message || "Unable to verify payment status.");
    }
    return result.data;
};