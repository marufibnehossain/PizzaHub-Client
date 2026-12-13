import { Users, UserRound, Store, ShieldOff } from "lucide-react";
import type { AdminUserStatistics } from "../../../types/user-management";

interface UserStatisticsCardsProps {
    statistics: AdminUserStatistics;
}

export default function UserStatisticsCards({ statistics }: UserStatisticsCardsProps) {
    const cards = [
        { label: "Total users", value: statistics.total, icon: Users, className: "bg-primary/10 text-primary" },
        { label: "Customers", value: statistics.customers, icon: UserRound, className: "bg-info/10 text-info" },
        { label: "Vendors", value: statistics.vendors, icon: Store, className: "bg-success/10 text-success" },
        { label: "Blocked accounts", value: statistics.blocked, icon: ShieldOff, className: "bg-destructive/10 text-destructive" },
    ];
    return (
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {cards.map(({ label, value, icon: Icon, className }) => (
                <div key={label} className="rounded-2xl border bg-card p-4 md:p-5">
                    <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-muted-foreground">{label}</p>
                        <div className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${className}`}>
                            <Icon className="size-5" />
                        </div>
                    </div>
                    <p className="mt-3 font-heading text-3xl font-semibold">{value}</p>
                </div>
            ))}
        </div>
    );
}