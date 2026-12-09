import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CustomerOrdersList from "../../../../components/dashboard/customer/CustomerOrdersList";
import { requireRole } from "../../../../lib/require-auth";

export default async function CustomerOrdersPage() {
    await requireRole("customer");

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-heading text-3xl font-semibold tracking-tight">My Orders</h1>
                    <p className="mt-2 text-sm text-muted-foreground">View and track your orders from local vendors.</p>
                </div>
                <Link href="/menu" className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                    Explore menu
                    <ArrowUpRight className="size-4" />
                </Link>
            </div>
            <CustomerOrdersList />
        </div>
    );
}