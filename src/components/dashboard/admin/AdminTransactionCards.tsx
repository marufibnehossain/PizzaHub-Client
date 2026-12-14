import { Eye, ReceiptText } from "lucide-react";
import { Button } from "../../ui/button";
import TransactionStatusBadge from "../../shared/TransactionStatusBadge";
import { formatDate, formatSubscriptionPrice } from "../../../lib/format";
import type { Transaction } from "../../../types/transaction";

interface AdminTransactionCardsProps {
    transactions: Transaction[];
    onViewDetails: (transaction: Transaction) => void;
}

export default function AdminTransactionCards({ transactions, onViewDetails }: AdminTransactionCardsProps) {
    return (
        <div className="grid gap-3 sm:grid-cols-2">
            {transactions.map((transaction) => (
                <article key={transaction._id} className="space-y-4 rounded-2xl border bg-card p-4">
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><ReceiptText className="size-5" /></div>
                            <div className="min-w-0">
                                <p className="wrap-break-word font-medium">{transaction.vendorName}</p>
                                <p className="wrap-break-word text-xs text-muted-foreground">{transaction.vendorEmail}</p>
                            </div>
                        </div>
                        <TransactionStatusBadge />
                    </div>
                    <div className="rounded-xl bg-muted p-3">
                        <p className="text-xs text-muted-foreground">Payment amount</p>
                        <p className="mt-1 font-heading text-2xl font-semibold">{formatSubscriptionPrice(transaction.amount, transaction.currency)}</p>
                    </div>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between gap-3"><span className="text-muted-foreground">Plan</span><span className="font-medium capitalize text-premium">{transaction.plan}</span></div>
                        <div className="flex justify-between gap-3"><span className="text-muted-foreground">Duration</span><span className="font-medium">{transaction.durationDays} days</span></div>
                        <div className="flex justify-between gap-3"><span className="text-muted-foreground">Recorded on</span><span className="font-medium">{formatDate(transaction.createdAt)}</span></div>
                    </div>
                    <Button type="button" variant="outline" onClick={() => onViewDetails(transaction)} className="w-full cursor-pointer rounded-full"><Eye className="size-4" /> View transaction</Button>
                </article>
            ))}
        </div>
    );
}