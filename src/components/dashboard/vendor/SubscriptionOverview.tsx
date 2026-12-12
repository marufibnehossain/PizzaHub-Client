import { Crown, Store, CalendarDays, UtensilsCrossed } from "lucide-react";
import { formatDate } from "../../../lib/format";
import type { SubscriptionInfo } from "../../../types/subscription";

interface SubscriptionOverviewProps {
    subscription: SubscriptionInfo;
}

export default function SubscriptionOverview({ subscription }: SubscriptionOverviewProps) {
    const { plan, usedSlots, maxItems, remainingSlots, expiresAt } = subscription;
    const isPremium = plan === "premium";
    const PlanIcon = isPremium ? Crown : Store;
    const usagePercentage = maxItems && maxItems > 0 ? Math.min((usedSlots / maxItems) * 100, 100) : 0;
    const isOverLimit = !isPremium && maxItems !== null && usedSlots > maxItems;

    return (
        <section className="space-y-6 rounded-2xl border bg-card p-5 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className={`flex size-14 shrink-0 items-center justify-center rounded-2xl ${isPremium ? "bg-premium/10 text-premium" : "bg-secondary text-muted-foreground"}`}>
                        <PlanIcon className="size-7" />
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Current membership</p>
                        <h2 className="mt-1 font-heading text-2xl font-semibold">{isPremium ? "Premium plan" : "Free plan"}</h2>
                    </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-xs font-semibold text-success">
                    <span className="size-1.5 rounded-full bg-current" />
                    Active
                </span>
            </div>
            <div className="grid gap-4 rounded-xl bg-muted p-4 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                    <UtensilsCrossed className="size-5 shrink-0 text-primary" />
                    <div>
                        <p className="text-xs text-muted-foreground">Menu item usage</p>
                        <p className="mt-1 font-medium">{usedSlots} / {maxItems ?? "Unlimited"}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <CalendarDays className="size-5 shrink-0 text-primary" />
                    <div>
                        <p className="text-xs text-muted-foreground">Membership expiration</p>
                        <p className="mt-1 font-medium">{expiresAt ? formatDate(expiresAt) : "No expiration"}</p>
                    </div>
                </div>
            </div>
            {!isPremium && (
                <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                        <p className="font-medium">Menu capacity</p>
                        <p className="text-muted-foreground">{usedSlots} of {maxItems} slots used</p>
                    </div>
                    <div role="progressbar" aria-label="Menu item capacity" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(usagePercentage)} className="h-2.5 overflow-hidden rounded-full bg-secondary">
                        <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${usagePercentage}%` }} />
                    </div>
                    {isOverLimit ? (
                        <div role="status" className="space-y-2 rounded-xl border border-warning/20 bg-warning/10 p-4">
                            <p className="text-sm font-semibold text-warning">Your menu exceeds the Free plan limit</p>
                            <p className="text-sm leading-relaxed text-muted-foreground">You have {usedSlots} pending or approved menu items. The Free plan permits up to {maxItems} slots. Only your first {maxItems} approved products remain eligible for public visibility. Upgrade to Premium or deactivate unnecessary items to manage your capacity.</p>
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground">{remainingSlots === 0 ? "Your menu capacity is full. Upgrade to Premium to unlock unlimited menu items." : `You have ${remainingSlots} remaining menu item slots.`}</p>
                    )}
                </div>
            )}
            {isPremium && <p className="rounded-xl bg-premium/10 p-3 text-sm font-medium text-premium">Your Premium membership unlocks unlimited menu items, a Premium badge and priority featured placement.</p>}
        </section>
    );
}