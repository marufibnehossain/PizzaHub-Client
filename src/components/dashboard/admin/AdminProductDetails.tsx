import { MapPin, CalendarDays, Clock3 } from "lucide-react";
import MenuStatusBadge from "../../shared/MenuStatusBadge";
import { formatPrice, formatDate } from "../../../lib/format";
import type { AdminMenuItem } from "../../../types/menu";

interface AdminProductDetailsProps {
    item: AdminMenuItem;
}

export default function AdminProductDetails({ item }: AdminProductDetailsProps) {
    return (
        <section className="space-y-6 rounded-2xl border bg-card p-5 md:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-primary">
                        {item.category}
                    </p>

                    <h2 className="mt-2 wrap-break-word font-heading text-2xl font-semibold tracking-tight md:text-3xl">
                        {item.itemName}
                    </h2>
                </div>

                <MenuStatusBadge status={item.status} />
            </div>

            <p className="font-heading text-3xl font-semibold">
                {formatPrice(item.price)}
            </p>

            <div className="space-y-2 border-t pt-5">

                <h3 className="font-heading text-lg font-semibold">
                    Product description
                </h3>

                <p className="whitespace-pre-wrap wrap-break-word text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                </p>

            </div>

            <div className="grid gap-4 border-t pt-5 sm:grid-cols-2">
                <div className="flex min-w-0 items-start gap-3">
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

                <div className="flex items-start gap-3">
                    <CalendarDays className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div>
                        <p className="text-xs text-muted-foreground">
                            Created
                        </p>

                        <p className="mt-1 text-sm font-medium">
                            {formatDate(item.createdAt)}
                        </p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <Clock3 className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div>
                        <p className="text-xs text-muted-foreground">
                            Last updated
                        </p>

                        <p className="mt-1 text-sm font-medium">
                            {formatDate(item.updatedAt)}
                        </p>
                    </div>
                </div>
            </div>

            <div className="rounded-xl bg-muted p-4">
                <p className="text-xs text-muted-foreground">
                    Menu item ID
                </p>

                <p className="mt-1 break-all font-mono text-xs">
                    {item._id}
                </p>
            </div>
        </section>
    );
}