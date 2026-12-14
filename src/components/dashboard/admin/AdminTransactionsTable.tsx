import { Eye } from "lucide-react";
import { Button } from "../../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import TransactionStatusBadge from "../../shared/TransactionStatusBadge";
import { formatDate, formatSubscriptionPrice } from "../../../lib/format";
import type { Transaction } from "../../../types/transaction";

interface AdminTransactionsTableProps {
    transactions: Transaction[];
    onViewDetails: (transaction: Transaction) => void;
}

export default function AdminTransactionsTable({ transactions, onViewDetails }: AdminTransactionsTableProps) {
    return (
        <div className="overflow-hidden rounded-2xl border bg-card">
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/60">
                        <TableHead className="pl-5">Vendor</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Plan</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="pr-5 text-right">Details</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {transactions.map((transaction) => (
                        <TableRow key={transaction._id}>
                            <TableCell className="py-4 pl-5">
                                <p className="font-medium">{transaction.vendorName}</p>
                                <p className="mt-1 text-xs text-muted-foreground">{transaction.vendorEmail}</p>
                            </TableCell>
                            <TableCell className="whitespace-nowrap font-semibold">{formatSubscriptionPrice(transaction.amount, transaction.currency)}</TableCell>
                            <TableCell>
                                <p className="text-sm font-medium capitalize text-premium">{transaction.plan}</p>
                                <p className="mt-1 whitespace-nowrap text-xs text-muted-foreground">{transaction.durationDays} days</p>
                            </TableCell>
                            <TableCell><TransactionStatusBadge /></TableCell>
                            <TableCell className="whitespace-nowrap text-sm text-muted-foreground">{formatDate(transaction.createdAt)}</TableCell>
                            <TableCell className="pr-5 text-right">
                                <Button type="button" variant="outline" size="sm" onClick={() => onViewDetails(transaction)} className="cursor-pointer rounded-full"><Eye className="size-4" /> View</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}