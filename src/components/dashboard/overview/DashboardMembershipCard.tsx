import Link from "next/link";
import { ArrowUpRight, Crown, Store } from "lucide-react";
import { formatDate } from "../../../lib/format";
import type { SubscriptionInfo } from "../../../types/subscription";

interface DashboardMembershipCardProps {
    subscription: SubscriptionInfo;
}

export default function DashboardMembershipCard({ subscription }: DashboardMembershipCardProps) {
    const isPremium = subscription.plan === "premium";
    const Icon = isPremium ? Crown : Store;
    const maxItems = subscription.maxItems;
    const usagePercentage = maxItems && maxItems > 0 ? Math.min((subscription.usedSlots / maxItems) * 100, 100) : 0;
    return (
        <section className="rounded-2xl border bg-card p-4 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                    <div className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${isPremium ? "bg-premium/10 text-premium" : "bg-primary/10 text-primary"}`}><Icon className="size-6" /></div>
                    <div>
                        <h2 className="font-heading text-xl font-semibold">{isPremium ? "Premium membership" : "Free membership"}</h2>
                        <p className="mt-1 text-sm text-muted-foreground">Your current subscription and menu capacity.</p>
                    </div>
                </div>
                <Link href="/dashboard/vendor/subscription" className="inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted">Manage subscription <ArrowUpRight className="size-4" /></Link>
            </div>
            <div className="mt-5 rounded-xl bg-muted p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="text-muted-foreground">Menu slots used</span>
                    <span className="font-semibold">{subscription.usedSlots} / {maxItems ?? "Unlimited"}</span>
                </div>
                {!isPremium && (
                    <div role="progressbar" aria-label="Menu capacity used" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(usagePercentage)} className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
                        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${usagePercentage}%` }} />
                    </div>
                )}
                {isPremium && subscription.expiresAt && <p className="mt-3 text-sm text-muted-foreground">Premium expires on {formatDate(subscription.expiresAt)}.</p>}
                {!isPremium && <p className="mt-3 text-sm text-muted-foreground">{subscription.remainingSlots ?? 0} additional menu slots available.</p>}
                {!isPremium && maxItems !== null && subscription.usedSlots > maxItems && <p className="mt-2 text-sm text-warning">Your menu exceeds the Free plan limit. Current visibility restrictions apply.</p>}
            </div>
        </section>
    );
}