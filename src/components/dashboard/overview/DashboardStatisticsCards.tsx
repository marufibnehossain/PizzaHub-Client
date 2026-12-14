import type { DashboardStatItem } from "../../../types/dashboard";

interface DashboardStatisticsCardsProps {
    items: DashboardStatItem[];
}

export default function DashboardStatisticsCards({ items }: DashboardStatisticsCardsProps) {
    return (
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {items.map(({ label, value, icon: Icon, className }) => (
                <div key={label} className="rounded-2xl border bg-card p-4 md:p-5">
                    <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-muted-foreground">{label}</p>
                        <div className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${className}`}><Icon className="size-5" /></div>
                    </div>
                    <p className="mt-3 wrap-break-word font-heading text-2xl font-semibold md:text-3xl">{value}</p>
                </div>
            ))}
        </div>
    );
}