import type { SubscriptionPlan } from "./subscription";

export interface Transaction {
    _id: string;
    vendorId: string;
    vendorName: string;
    vendorEmail: string;
    stripeSessionId: string;
    paymentIntentId: string;
    plan: SubscriptionPlan;
    amount: number;
    currency: string;
    status: "paid";
    durationDays: number;
    subscriptionStartsAt: string;
    subscriptionExpiresAt: string;
    createdAt: string;
}