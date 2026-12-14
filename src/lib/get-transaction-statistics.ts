import type { Transaction, TransactionStatistics } from "../types/transaction";

export const getTransactionStatistics = (transactions: Transaction[]): TransactionStatistics => {
    const monthFormatter = new Intl.DateTimeFormat("en-GB", { month: "numeric", year: "numeric", timeZone: "Asia/Dhaka" });
    const currentMonth = monthFormatter.format(new Date());
    const monthlyTransactions = transactions.filter((transaction) => monthFormatter.format(new Date(transaction.createdAt)) === currentMonth);
    return {
        totalRevenue: transactions.reduce((total, transaction) => total + transaction.amount, 0),
        totalTransactions: transactions.length,
        payingVendors: new Set(transactions.map((transaction) => transaction.vendorId)).size,
        monthlyRevenue: monthlyTransactions.reduce((total, transaction) => total + transaction.amount, 0),
    };
};