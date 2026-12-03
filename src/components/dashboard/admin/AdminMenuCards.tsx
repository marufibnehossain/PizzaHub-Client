import { MapPin, CalendarDays, Store } from "lucide-react";
import MenuItemThumbnail from "../../shared/MenuItemThumbnail";
import MenuStatusBadge from "../../shared/MenuStatusBadge";
import AdminVendorInfo from "./AdminVendorInfo";
import { formatPrice, formatDate } from "../../../lib/format";
import type { AdminMenuItem } from "../../../types/menu";
import AdminMenuItemLink from "./AdminMenuItemLink";

interface AdminMenuCardsProps {
    menuItems: AdminMenuItem[];
}

export default function AdminMenuCards({ menuItems }: AdminMenuCardsProps) {
    return (
        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:hidden">

            {menuItems.map((item) => (
                <article
                    key={item._id}
                    className="min-w-0 rounded-xl border bg-card p-4"
                >

                    <div className="flex items-start gap-3">

                        <MenuItemThumbnail
                            src={item.images[0]}
                            alt={item.itemName}
                            className="size-24"
                        />

                        <div className="min-w-0 flex-1">

                            <MenuStatusBadge
                                status={item.status}
                            />

                            <h3 className="mt-2 wrap-break-word font-heading text-lg font-semibold">
                                {item.itemName}
                            </h3>

                            <p className="mt-1 text-xs text-muted-foreground">
                                {item.category}
                            </p>

                            <p className="mt-2 font-heading text-lg font-semibold">
                                {formatPrice(item.price)}
                            </p>

                        </div>

                    </div>

                    <div className="mt-4 flex items-start gap-3 rounded-xl bg-secondary p-3">

                        <Store className="mt-0.5 size-4 shrink-0 text-primary" />

                        <div className="min-w-0 flex-1">

                            <p className="mb-1.5 text-xs text-muted-foreground">
                                Vendor
                            </p>

                            <AdminVendorInfo
                                vendor={item.vendor}
                            />

                        </div>

                    </div>

                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t pt-3 text-xs text-muted-foreground">

                        <div className="flex min-w-0 items-center gap-1.5">

                            <MapPin className="size-3.5 shrink-0" />

                            <span className="wrap-break-word">
                                {item.location}
                            </span>

                        </div>

                        <div className="flex items-center gap-1.5">

                            <CalendarDays className="size-3.5 shrink-0" />

                            {formatDate(item.createdAt)}

                        </div>

                    </div>
                    <div className="mt-4 flex justify-end border-t pt-3">
                        <AdminMenuItemLink item={item} />
                    </div>

                </article>
            ))}

        </div>
    );
}