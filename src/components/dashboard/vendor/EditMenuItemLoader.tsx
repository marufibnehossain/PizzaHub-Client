"use client";

import { useEffect, useState } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";
import EditMenuItemForm from "./EditMenuItemForm";
import { getVendorMenuItem } from "../../../lib/api/menu";
import { getVendorSubscription } from "../../../lib/api/subscription";
import type { MenuItem } from "../../../types/menu";
import type { SubscriptionInfo } from "../../../types/subscription";

interface EditMenuItemLoaderProps {
    id: string;
}

export default function EditMenuItemLoader({ id }: EditMenuItemLoaderProps) {
    const [menuItem, setMenuItem] = useState<MenuItem | null>(null);
    const [subscription, setSubscription] = useState<SubscriptionInfo | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [refreshCount, setRefreshCount] = useState<number>(0);

    useEffect(() => {
        let ignore = false;

        const fetchMenuItem =
            async (): Promise<void> => {
                try {
                    const [item, subscriptionInfo] = await Promise.all([
                        getVendorMenuItem(id),
                        getVendorSubscription(),
                    ]);

                    if (!ignore) {
                        setMenuItem(item);
                        setSubscription(subscriptionInfo);
                    }

                } catch (error: unknown) {
                    if (!ignore) {
                        setErrorMessage(error instanceof Error ? error.message : "Failed to load menu item.");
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

    const handleRetry = (): void => {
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
                aria-label="Loading menu item"
                className="space-y-6"
            >
                <Skeleton className="h-32 rounded-2xl" />

                <div className="grid gap-6 xl:grid-cols-5">
                    <Skeleton className="h-112 rounded-2xl xl:col-span-3" />

                    <Skeleton className="h-80 rounded-2xl xl:col-span-2" />
                </div>
            </div>
        );
    }

    if (errorMessage || !menuItem || !subscription) {
        return (
            <section
                role="alert"
                className="flex min-h-72 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center"
            >
                <AlertCircle className="size-10 text-destructive" />

                <h2 className="mt-4 font-heading text-xl font-semibold">
                    Unable to load menu item
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                    {errorMessage || "Menu item information is unavailable."}
                </p>

                <Button
                    type="button"
                    variant="outline"
                    onClick={handleRetry}
                    className="mt-5 cursor-pointer rounded-full"
                >
                    <RefreshCw className="size-4" />
                    Try again
                </Button>
            </section>
        );
    }

    return (
        <EditMenuItemForm
            key={menuItem._id}
            menuItem={menuItem}
            subscription={subscription}
        />
    );
}