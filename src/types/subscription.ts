import type { Transaction } from "./transaction";

export type SubscriptionPlan = "free" | "premium";
export interface VendorSubscription {
  subscriptionPlan: SubscriptionPlan;
  subscriptionExpiresAt?: string | null;
}

export interface SubscriptionInfo {
    plan: SubscriptionPlan;
    usedSlots: number;
    maxItems: number | null;
    remainingSlots: number | null;
    expiresAt: string | null;
    premiumOffer: PremiumOffer;
}

export interface SubscriptionInfoResponse {
    success: boolean;
    message: string;
    data?: SubscriptionInfo;
}

export interface PremiumOffer {
    priceCents: number;
    currency: string;
    durationDays: number;
}

export interface CheckoutSession {
    sessionId: string;
    checkoutUrl: string;
}

export interface CheckoutSessionResponse {
    success: boolean;
    message: string;
    data?: CheckoutSession;
}

export type PaymentFulfillmentStatus = "pending" | "confirmed";

export type SubscriptionPayment = Pick<Transaction, "_id" | "stripeSessionId" | "amount" | "currency" | "durationDays" | "subscriptionExpiresAt">;

export interface PaymentStatusInfo {
    status: PaymentFulfillmentStatus;
    transaction: SubscriptionPayment | null;
}

export interface PaymentStatusResponse {
    success: boolean;
    message: string;
    data?: PaymentStatusInfo;
}

export interface SubscriptionSearchParams {
    payment?: string | string[];
    session_id?: string | string[];
}