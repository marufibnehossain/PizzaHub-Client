import { Store, Crown, Check, ArrowUpRight, LoaderCircle, ShieldCheck } from "lucide-react";
import { Button } from "../../ui/button";
import { formatSubscriptionPrice } from "../../../lib/format";
import type { SubscriptionInfo } from "../../../types/subscription";

interface SubscriptionPlanCardsProps {
    subscription: SubscriptionInfo;
    isCheckingOut: boolean;
    upgradeDisabled: boolean;
    onUpgrade: () => void;
}

const FREE_FEATURES = ["Up to 3 pending or approved menu items", "Receive and manage customer orders", "Standard marketplace visibility"];
const PREMIUM_FEATURES = ["Unlimited menu items", "Receive and manage customer orders", "Premium Vendor badge", "Priority featured homepage placement"];

export default function SubscriptionPlanCards({ subscription, isCheckingOut, upgradeDisabled, onUpgrade }: SubscriptionPlanCardsProps) {
    const isPremium = subscription.plan === "premium";
    const { priceCents, currency, durationDays } = subscription.premiumOffer;
    const isValidOffer = Number.isSafeInteger(priceCents) && priceCents >= 50 && currency === "usd" && Number.isSafeInteger(durationDays) && durationDays > 0 && durationDays <= 365;

    return (
        <section className="space-y-5">
            <div>
                <h2 className="font-heading text-2xl font-semibold">Choose your plan</h2>
                <p className="mt-1 text-sm text-muted-foreground">Find the right membership for your business.</p>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
                <article className="flex flex-col rounded-2xl border bg-card p-6 md:p-7">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                        <Store className="size-6" />
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-semibold">Free</h3>
                    <p className="mt-2 text-sm text-muted-foreground">Everything you need to get started.</p>
                    <p className="mt-5 font-heading text-4xl font-semibold">$0.00</p>
                    <p className="mt-1 text-sm text-muted-foreground">Free forever</p>
                    <ul className="my-6 flex-1 space-y-4 border-t pt-6">
                        {FREE_FEATURES.map((feature) => (
                            <li key={feature} className="flex items-start gap-3 text-sm">
                                <Check className="mt-0.5 size-4 shrink-0 text-success" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                    <Button type="button" variant="outline" disabled className="h-12 w-full rounded-full">
                        {isPremium ? "Available after Premium expires" : "Current plan"}
                    </Button>
                </article>
                <article className="relative flex flex-col rounded-2xl border-2 border-primary bg-card p-6 md:p-7">
                    <span className="absolute right-4 top-4 rounded-full bg-premium/10 px-3 py-1 text-xs font-semibold text-premium">Premium</span>
                    <div className="flex size-12 items-center justify-center rounded-xl bg-premium/10 text-premium">
                        <Crown className="size-6" />
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-semibold">Premium</h3>
                    <p className="mt-2 text-sm text-muted-foreground">More opportunities for a growing business.</p>
                    <p className="mt-5 font-heading text-4xl font-semibold">{isValidOffer ? formatSubscriptionPrice(priceCents, currency) : "Unavailable"}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{isValidOffer ? `For ${durationDays} days of access` : "Pricing is temporarily unavailable"}</p>
                    <ul className="my-6 flex-1 space-y-4 border-t pt-6">
                        {PREMIUM_FEATURES.map((feature) => (
                            <li key={feature} className="flex items-start gap-3 text-sm">
                                <Check className="mt-0.5 size-4 shrink-0 text-success" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                    <Button type="button" disabled={isPremium || isCheckingOut || upgradeDisabled || !isValidOffer} onClick={onUpgrade} className="h-12 w-full cursor-pointer rounded-full font-semibold">
                        {isCheckingOut ? <LoaderCircle className="size-4 animate-spin" /> : isPremium ? <Check className="size-4" /> : <ArrowUpRight className="size-4" />}
                        {isCheckingOut ? "Opening Stripe Checkout..." : isPremium ? "Current plan" : "Upgrade to Premium"}
                    </Button>
                    <p className="mt-3 text-center text-xs text-muted-foreground">One-time payment. No automatic renewal.</p>
                </article>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="size-4 shrink-0 text-success" />
                <p>Secure test payments powered by Stripe</p>
            </div>
        </section>
    );
}