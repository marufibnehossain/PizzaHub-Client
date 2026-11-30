import { MapPin, CalendarDays } from "lucide-react";
import MenuStatusBadge from "../../shared/MenuStatusBadge";
import MenuItemThumbnail from "../../shared/MenuItemThumbnail";
import type { MenuItem, MenuManagementAction } from "../../../types/menu";
import { formatPrice, formatDate } from "../../../lib/format";
import MenuItemActions from "./MenuItemActions";

interface VendorMenuCardsProps {
    menuItems: MenuItem[];
    onAction: (
        item: MenuItem,
        action: MenuManagementAction
    ) => void;
}

export default function VendorMenuCards({ menuItems, onAction }: VendorMenuCardsProps) {
    return (
        <div className="space-y-3 p-4 md:hidden">
            {menuItems.map((item) => (
                <article key={item._id} className="rounded-xl border bg-card p-4">
                    <div className="flex items-start gap-3">
                        <MenuItemThumbnail
                            src={item.images[0]}
                            alt={item.itemName}
                            className="size-24"
                        />
                        <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                                <MenuStatusBadge status={item.status} />
                                <MenuItemActions item={item} onAction={onAction} />
                            </div>
                            <h3 className="mt-2 wrap-break-word font-heading text-lg font-semibold">{item.itemName}</h3>
                            <p className="mt-1 text-xs text-muted-foreground">{item.category}</p>
                            <p className="mt-2 font-heading text-lg font-semibold">{formatPrice(item.price)}</p>
                        </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t pt-3 text-xs text-muted-foreground">
                        <div className="flex min-w-0 items-center gap-1.5">
                            <MapPin className="size-3.5 shrink-0" />
                            <span className="wrap-break-word">{item.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <CalendarDays className="size-3.5 shrink-0" />
                            {formatDate(item.createdAt)}
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}