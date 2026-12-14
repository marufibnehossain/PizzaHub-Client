"use client";

import { useEffect, useState } from "react";
import { AlertCircle, RefreshCw, Search, X, ReceiptText } from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Skeleton } from "../../ui/skeleton";
import TransactionStatisticsCards from "./TransactionStatisticsCards";
import AdminTransactionsTable from "./AdminTransactionsTable";
import AdminTransactionCards from "./AdminTransactionCards";
import TransactionDetailsDialog from "./TransactionDetailsDialog";
import { getAdminTransactions } from "../../../lib/api/admin-transactions";
import { getTransactionStatistics } from "../../../lib/get-transaction-statistics";
import type { Transaction } from "../../../types/transaction";

export default function AdminTransactionsList() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [search, setSearch] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [refreshCount, setRefreshCount] = useState<number>(0);
    const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

    useEffect(() => {
        let ignore = false;
        const loadTransactions = async (): Promise<void> => {
            try {
                const result = await getAdminTransactions();
                if (!ignore) setTransactions(result);
            } catch (error: unknown) {
                if (!ignore) setErrorMessage(error instanceof Error ? error.message : "Unable to retrieve transactions.");
            } finally {
                if (!ignore) setIsLoading(false);
            }
        };
        void loadTransactions();
        return () => {
            ignore = true;
        };
    }, [refreshCount]);

    const statistics = getTransactionStatistics(transactions);
    const searchText = search.trim().toLowerCase();
    const filteredTransactions = transactions.filter((transaction) => {
        const searchableValues = [transaction.vendorName, transaction.vendorEmail, transaction._id, transaction.vendorId, transaction.stripeSessionId, transaction.paymentIntentId];
        return searchableValues.some((value) => value.toLowerCase().includes(searchText));
    });

    const handleRefresh = (): void => {
        setErrorMessage("");
        setIsLoading(true);
        setRefreshCount((previousCount) => previousCount + 1);
    };

    if (isLoading) {
        return (
            <div role="status" aria-label="Loading transactions" className="space-y-5">
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                    {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-28 rounded-2xl" />)}
                </div>
                <Skeleton className="h-20 rounded-2xl" />
                {Array.from({ length: 5 }, (_, index) => <Skeleton key={index} className="h-20 rounded-xl" />)}
            </div>
        );
    }

    if (errorMessage) {
        return (
            <div role="alert" className="flex min-h-80 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                <AlertCircle className="size-10 text-destructive" />
                <h2 className="mt-4 font-heading text-xl font-semibold">Unable to load transactions</h2>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">{errorMessage}</p>
                <Button type="button" onClick={handleRefresh} className="mt-5 cursor-pointer rounded-full"><RefreshCw className="size-4" /> Try again</Button>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            <TransactionStatisticsCards statistics={statistics} />
            <div className="flex items-start gap-2 rounded-xl bg-muted p-3 text-sm text-muted-foreground">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                <p>PizzaHub uses Stripe test payments. These totals represent verified sandbox transactions, not actual earnings.</p>
            </div>
            <div className="flex flex-col gap-3 rounded-2xl border bg-card p-4 sm:flex-row">
                <div className="relative min-w-0 flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search Vendor, email or payment ID..." aria-label="Search transactions" className="h-11 rounded-xl pl-10" />
                </div>
                {search && <Button type="button" variant="outline" onClick={() => setSearch("")} className="h-11 cursor-pointer rounded-xl"><X className="size-4" /> Clear</Button>}
                <Button type="button" variant="outline" onClick={handleRefresh} className="h-11 cursor-pointer rounded-xl"><RefreshCw className="size-4" /> Refresh</Button>
            </div>
            <p className="text-sm text-muted-foreground">Showing {filteredTransactions.length} of {transactions.length} transactions</p>
            {filteredTransactions.length === 0 ? (
                <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                    <div className="flex size-16 items-center justify-center rounded-full bg-secondary"><ReceiptText className="size-8 text-muted-foreground" /></div>
                    <h2 className="mt-4 font-heading text-xl font-semibold">No transactions found</h2>
                    <p className="mt-2 max-w-sm text-sm text-muted-foreground">{transactions.length === 0 ? "Verified Premium subscription payments will appear here." : "No transactions match your current search."}</p>
                    {transactions.length > 0 && <Button type="button" variant="outline" onClick={() => setSearch("")} className="mt-4 cursor-pointer rounded-full">Clear search</Button>}
                </div>
            ) : (
                <>
                    <div className="hidden xl:block"><AdminTransactionsTable transactions={filteredTransactions} onViewDetails={setSelectedTransaction} /></div>
                    <div className="xl:hidden"><AdminTransactionCards transactions={filteredTransactions} onViewDetails={setSelectedTransaction} /></div>
                </>
            )}
            {selectedTransaction && <TransactionDetailsDialog transaction={selectedTransaction} onClose={() => setSelectedTransaction(null)} />}
        </div>
    );
}