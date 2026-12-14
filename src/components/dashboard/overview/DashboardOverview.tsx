"use client";

import { useEffect, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";
import CustomerDashboard from "./CustomerDashboard";
import VendorDashboard from "./VendorDashboard";
import AdminDashboard from "./AdminDashboard";
import { getCustomerDashboard, getVendorDashboard, getAdminDashboard } from "../../../lib/api/dashboard";
import type { DashboardOverviewData } from "../../../types/dashboard";
import type { UserRole } from "../../../types/auth";

interface DashboardOverviewProps {
    role: UserRole;
}

export default function DashboardOverview({ role }: DashboardOverviewProps) {
    const [overview, setOverview] = useState<DashboardOverviewData | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [refreshCount, setRefreshCount] = useState<number>(0);

    useEffect(() => {
        let ignore = false;
        const loadDashboard = async (): Promise<void> => {
            try {
                if (role === "customer") {
                    const data = await getCustomerDashboard();
                    if (!ignore) setOverview({ role: "customer", data });
                } else if (role === "vendor") {
                    const data = await getVendorDashboard();
                    if (!ignore) setOverview({ role: "vendor", data });
                } else {
                    const data = await getAdminDashboard();
                    if (!ignore) setOverview({ role: "admin", data });
                }
            } catch (error: unknown) {
                if (!ignore) setErrorMessage(error instanceof Error ? error.message : "Unable to retrieve dashboard statistics.");
            } finally {
                if (!ignore) setIsLoading(false);
            }
        };
        void loadDashboard();
        return () => {
            ignore = true;
        };
    }, [role, refreshCount]);

    const handleRefresh = (): void => {
        setErrorMessage("");
        setIsLoading(true);
        setRefreshCount((previousCount) => previousCount + 1);
    };

    if (isLoading) {
        return (
            <div role="status" aria-label="Loading dashboard" className="space-y-5">
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                    {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-28 rounded-2xl" />)}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                    <Skeleton className="h-20 rounded-2xl" />
                    <Skeleton className="h-20 rounded-2xl" />
                </div>
                <div className="grid gap-5 xl:grid-cols-2">
                    <Skeleton className="h-80 rounded-2xl" />
                    <Skeleton className="h-80 rounded-2xl" />
                </div>
            </div>
        );
    }

    if (errorMessage || !overview || overview.role !== role) {
        return (
            <div role="alert" className="flex min-h-80 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                <AlertCircle className="size-10 text-destructive" />
                <h2 className="mt-4 font-heading text-xl font-semibold">Unable to load dashboard</h2>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">{errorMessage || "Dashboard information is unavailable."}</p>
                <Button type="button" onClick={handleRefresh} className="mt-5 cursor-pointer rounded-full"><RefreshCw className="size-4" /> Try again</Button>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            <div className="flex justify-end">
                <Button type="button" variant="outline" size="sm" onClick={handleRefresh} className="cursor-pointer rounded-full"><RefreshCw className="size-4" /> Refresh overview</Button>
            </div>
            {overview.role === "customer" && <CustomerDashboard data={overview.data} />}
            {overview.role === "vendor" && <VendorDashboard data={overview.data} />}
            {overview.role === "admin" && <AdminDashboard data={overview.data} />}
        </div>
    );
}