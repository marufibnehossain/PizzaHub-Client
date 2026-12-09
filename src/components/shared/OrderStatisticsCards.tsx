import { ShoppingBag, Clock, CheckCircle2, XCircle, Ban } from "lucide-react";
import type { Order, OrderStatistics } from "../../types/order";

interface OrderStatisticsCardsProps {
    orders: Order[];
}

export default function OrderStatisticsCards({ orders }: OrderStatisticsCardsProps) {
    const statistics: OrderStatistics = {
        total: orders.length,
        pending: orders.filter((order) => order.status === "pending").length,
        accepted: orders.filter((order) => order.status === "accepted").length,
        rejected: orders.filter((order) => order.status === "rejected").length,
        cancelled: orders.filter((order) => order.status === "cancelled").length,
    };

    const cards = [
        { label: "Total orders", value: statistics.total, icon: ShoppingBag, style: "bg-primary/10 text-primary" },
        { label: "Pending", value: statistics.pending, icon: Clock, style: "bg-warning/10 text-warning" },
        { label: "Accepted", value: statistics.accepted, icon: CheckCircle2, style: "bg-success/10 text-success" },
        { label: "Rejected", value: statistics.rejected, icon: XCircle, style: "bg-destructive/10 text-destructive" },
        { label: "Cancelled", value: statistics.cancelled, icon: Ban, style: "bg-muted text-muted-foreground" },
    ];

    return (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
            {cards.map((card) => {
                const Icon = card.icon;

                return (
                    <div key={card.label} className="min-w-0 space-y-4 rounded-2xl border bg-card p-4 md:p-5">
                        <div className={`flex size-11 items-center justify-center rounded-xl ${card.style}`}>
                            <Icon className="size-5" />
                        </div>
                        <div>
                            <p className="font-heading text-3xl font-semibold">{card.value}</p>
                            <p className="mt-1 text-sm text-muted-foreground">{card.label}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}