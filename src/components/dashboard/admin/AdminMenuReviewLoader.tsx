"use client";

import { useEffect, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";
import AdminMenuReview from "./AdminMenuReview";
import { getAdminMenuItem } from "../../../lib/api/admin";
import type { AdminMenuItem } from "../../../types/menu";

interface AdminMenuReviewLoaderProps {
    id: string;
}

export default function AdminMenuReviewLoader({ id }: AdminMenuReviewLoaderProps) {
    const [menuItem, setMenuItem] = useState<AdminMenuItem | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [refreshCount, setRefreshCount] = useState<number>(0);

    useEffect(() => {
        let ignore = false;

        const fetchMenuItem = async (): Promise<void> => {
            try {
                const item = await getAdminMenuItem(id);

                if (!ignore) {
                    setMenuItem(item);
                }

            } catch (error: unknown) {
                if (!ignore) {
                    setErrorMessage(error instanceof Error ? error.message : "Failed to retrieve menu item.");
                }

            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        };

    void fetchMenuItem();

    return () => {
        ignore = true;
    };

}, [id, refreshCount]);

    const handleRefresh = (): void => {
        if (isLoading) {
            return;
        }

        setIsLoading(true);
        setErrorMessage("");

        setRefreshCount(
            (previousCount) => previousCount + 1
        );
    };

    if (isLoading) {
        return (
            <div
                role="status"
                aria-label="Loading product details"
                className="space-y-6"
            >

                <Skeleton className="h-24 w-full rounded-2xl" />

                <div className="grid gap-6 xl:grid-cols-5">

                    <div className="space-y-6 xl:col-span-3">

                        <Skeleton className="aspect-[4/3] w-full rounded-2xl" />

                        <Skeleton className="h-72 w-full rounded-2xl" />

                    </div>

                    <div className="space-y-6 xl:col-span-2">

                        <Skeleton className="h-56 w-full rounded-2xl" />

                        <Skeleton className="h-64 w-full rounded-2xl" />

                    </div>

                </div>

                <span className="sr-only">
                    Loading menu item information...
                </span>

            </div>
        );
    }

    if (errorMessage || !menuItem) {
        return (
            <section
                role="alert"
                className="flex min-h-72 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center"
            >

                <div className="flex size-16 items-center justify-center rounded-2xl bg-destructive/10">

                    <AlertCircle className="size-8 text-destructive" />

                </div>

                <h2 className="mt-5 font-heading text-xl font-semibold">
                    Unable to load menu item
                </h2>

                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                    {errorMessage ||
                        "Menu item information is unavailable."}
                </p>

                <Button
                    type="button"
                    variant="outline"
                    onClick={handleRefresh}
                    className="mt-5 cursor-pointer rounded-full px-6"
                >
                    <RefreshCw className="size-4" />
                    Try again
                </Button>

            </section>
        );
    }

    return (
        <AdminMenuReview
            key={`${menuItem._id}-${refreshCount}`}
            initialItem={menuItem}
            onRefresh={handleRefresh}
        />
    );
}