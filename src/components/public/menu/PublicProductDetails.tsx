import {
    MapPin,
    Store,
    ShoppingBag,
    CheckCircle2,
} from "lucide-react";

import { Button } from "../../ui/button";
import PremiumBadge from "../../shared/PremiumBadge";
import { formatPrice } from "../../../lib/format";
import type { PublicMenuItem } from "../../../types/menu";

interface PublicProductDetailsProps {
    item: PublicMenuItem;
}

export default function PublicProductDetails({ item }: PublicProductDetailsProps) {
    const isPremium = item.vendor.subscriptionPlan === "premium";

    return (
        <section className="min-w-0 space-y-6">
            <div>
                <p className="text-sm font-medium text-primary">
                    {item.category}
                </p>

                <h1 className="mt-3 wrap-break-word font-heading text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                    {item.itemName}
                </h1>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                    <p className="font-heading text-3xl font-semibold md:text-4xl">
                        {formatPrice(item.price)}
                    </p>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-3 py-1.5 text-xs font-medium text-success">
                        <CheckCircle2 className="size-4" />
                        Available to order
                    </span>
                </div>
            </div>

            <div className="space-y-3 border-t pt-6">
                <h2 className="font-heading text-xl font-semibold">
                    About this item
                </h2>

                <p className="whitespace-pre-wrap wrap-break-word text-sm leading-relaxed text-muted-foreground md:text-base">
                    {item.description}
                </p>
            </div>

            <div className="space-y-5 rounded-2xl bg-secondary p-5 md:p-6">
                <div className="flex items-start gap-3">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                        <Store className="size-6 text-primary" />
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground">
                            Provided by
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                            <h2 className="wrap-break-word font-heading text-lg font-semibold">
                                {item.vendor.displayName}
                            </h2>
                            {isPremium && (
                                <PremiumBadge />
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-start gap-3 border-t pt-5">
                    <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                            Location
                        </p>
                        <p className="mt-1 wrap-break-word text-sm font-medium">
                            {item.location}
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-3">
                <Button
                    type="button"
                    disabled
                    className="h-12 w-full rounded-full text-base font-semibold"
                >
                    <ShoppingBag className="size-5" />
                    Order now
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                    Online ordering will be available
                    when the ordering system is ready.
                </p>
            </div>
        </section>
    );
}