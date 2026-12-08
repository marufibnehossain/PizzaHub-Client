import { MapPin, Store } from "lucide-react";
import MenuItemThumbnail from "../../shared/MenuItemThumbnail";
import PremiumBadge from "../../shared/PremiumBadge";
import { formatPrice } from "../../../lib/format";
import type { PublicMenuItem } from "../../../types/menu";

interface PublicMenuCardProps {
    item: PublicMenuItem;
}

export default function PublicMenuCard({ item }: PublicMenuCardProps) {
    const isPremium = item.vendor.subscriptionPlan === "premium";

    return (
        <article className="group flex h-full min-w-0 flex-col rounded-3xl border bg-card p-3 transition-shadow hover:shadow-md">
            <div className="relative overflow-hidden rounded-2xl">
                <MenuItemThumbnail
                    src={item.images[0]}
                    alt={item.itemName}
                    className="aspect-square w-full transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                />

                {isPremium && (
                    <div className="absolute left-3 top-3 rounded-full bg-card shadow-sm">
                        <PremiumBadge />
                    </div>
                )}
            </div>

            <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                <p className="text-xs font-medium text-primary">
                    {item.category}
                </p>

                <h2 className="mt-2 line-clamp-2 font-heading text-xl font-semibold leading-snug">
                    {item.itemName}
                </h2>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                </p>

                <div className="mt-4 space-y-2">
                    <div className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
                        <Store className="size-4 shrink-0" />

                        <span className="truncate">
                            {item.vendor.displayName}
                        </span>
                    </div>

                    <div className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="size-4 shrink-0" />

                        <span className="truncate">
                            {item.location}
                        </span>
                    </div>
                </div>

                <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between gap-3 border-t pt-4">
                        <p className="font-heading text-2xl font-semibold">
                            {formatPrice(item.price)}
                        </p>
                    </div>
                </div>
            </div>
        </article>
    );
}