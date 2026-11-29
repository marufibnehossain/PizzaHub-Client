import { Pizza, CheckCircle2, Clock3, CircleX, EyeOff } from "lucide-react";
import type { MenuItem, MenuStatistics } from "../../../types/menu";

interface MenuStatisticsCardsProps {
    menuItems: MenuItem[];
}

export default function MenuStatisticsCards({ menuItems }: MenuStatisticsCardsProps) {
    const statistics: MenuStatistics = {
        total: menuItems.length,
        approved: menuItems.filter((item) => item.status === "approved").length,
        pending: menuItems.filter((item) => item.status === "pending").length,
        rejected: menuItems.filter((item) => item.status === "rejected").length,
        inactive: menuItems.filter((item) => item.status === "inactive").length,
    };

    const cards = [
        {
            label: "Total items",
            value: statistics.total,
            icon: Pizza,
            className: "bg-primary/10 text-primary",
        },
        {
            label: "Approved",
            value: statistics.approved,
            icon: CheckCircle2,
            className: "bg-success/10 text-success",
        },
        {
            label: "Pending",
            value: statistics.pending,
            icon: Clock3,
            className: "bg-warning/10 text-warning",
        },
        {
            label: "Rejected",
            value: statistics.rejected,
            icon: CircleX,
            className: "bg-destructive/10 text-destructive",
        },
        {
            label: "Inactive",
            value: statistics.inactive,
            icon: EyeOff,
            className: "bg-muted text-muted-foreground",
        },
    ];

    return (
        <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">

            {cards.map((card) => {
                const Icon = card.icon;

                return (
                    <div
                        key={card.label}
                        className="rounded-2xl border bg-card p-4"
                    >
                        <div className={`flex size-10 items-center justify-center rounded-xl ${card.className}`}>
                            <Icon className="size-5" />
                        </div>

                        <p className="mt-4 text-sm text-muted-foreground">
                            {card.label}
                        </p>

                        <p className="mt-1 font-heading text-3xl font-semibold tracking-tight">
                            {card.value}
                        </p>
                    </div>
                );
            })}

        </section>
    );
}