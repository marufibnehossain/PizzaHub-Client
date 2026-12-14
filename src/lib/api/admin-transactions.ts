import { authClient } from "../auth-client";
import type { Transaction, TransactionsResponse } from "../../types/transaction";

export const getAdminTransactions = async (): Promise<Transaction[]> => {
    const { data, error } = await authClient.token();
    if (error || !data?.token) {
        throw new Error("Please sign in to view transactions.");
    }
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/transactions`, {
        method: "GET",
        headers: { Authorization: `Bearer ${data.token}` },
        cache: "no-store",
    });
    const result: TransactionsResponse = await response.json();
    if (!response.ok || !result.success || !Array.isArray(result.data)) {
        throw new Error(result.message || "Failed to retrieve transactions.");
    }
    return result.data;
};