import AdminTransactionsList from "../../../../components/dashboard/admin/AdminTransactionsList";
import { requireRole } from "../../../../lib/require-auth";

export default async function AdminTransactionsPage() {
    await requireRole("admin");
    return (
        <div className="space-y-6">
            <div>
                <h1 className="font-heading text-3xl font-semibold tracking-tight">Transactions</h1>
                <p className="mt-2 text-sm text-muted-foreground">Monitor verified Premium subscription payments and platform revenue.</p>
            </div>
            <AdminTransactionsList />
        </div>
    );
}