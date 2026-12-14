import { Wallet, ReceiptText, Store, CalendarDays } from "lucide-react";
import { formatSubscriptionPrice } from "../../../lib/format";
import type { TransactionStatistics } from "../../../types/transaction";

interface TransactionStatisticsCardsProps {
    statistics: TransactionStatistics;
}

export default function TransactionStatisticsCards({ statistics }: TransactionStatisticsCardsProps) {
    const cards = [
        { label: "Total revenue", value: formatSubscriptionPrice(statistics.totalRevenue, "usd"), icon: Wallet, className: "bg-success/10 text-success" },
        { label: "Transactions", value: statistics.totalTransactions, icon: ReceiptText, className: "bg-primary/10 text-primary" },
        { label: "Paying vendors", value: statistics.payingVendors, icon: Store, className: "bg-info/10 text-info" },
        { label: "This month", value: formatSubscriptionPrice(statistics.monthlyRevenue, "usd"), icon: CalendarDays, className: "bg-premium/10 text-premium" },
    ];
    return (
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {cards.map(({ label, value, icon: Icon, className }) => (
                <div key={label} className="rounded-2xl border bg-card p-4 md:p-5">
                    <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-muted-foreground">{label}</p>
                        <div className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${className}`}><Icon className="size-5" /></div>
                    </div>
                    <p className="mt-3 break-all font-heading text-2xl font-semibold md:text-3xl">{value}</p>
                </div>
            ))}
        </div>
    );
}