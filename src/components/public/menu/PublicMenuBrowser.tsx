"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    AlertCircle,
    RefreshCw,
} from "lucide-react";

import { Button } from "../../ui/button";

import PublicMenuFilterBar from "./PublicMenuFilterBar";
import PublicMenuGrid from "./PublicMenuGrid";

import {
    getPublicMenuItems,
} from "../../../lib/api/public-menu";

import {
    DEFAULT_PUBLIC_MENU_FILTERS,
} from "../../../constants/public-menu";

import type {
    MenuCategory,
    PublicMenuFilters,
    PublicMenuItem,
} from "../../../types/menu";

interface PublicMenuBrowserProps {
    initialCategory?: MenuCategory;
}

export default function PublicMenuBrowser({ initialCategory }: PublicMenuBrowserProps) {

    const [filters, setFilters] = useState<PublicMenuFilters>({
        ...DEFAULT_PUBLIC_MENU_FILTERS,
        category: initialCategory ?? "all",
    });

    const [appliedFilters, setAppliedFilters] = useState<PublicMenuFilters>({
        ...DEFAULT_PUBLIC_MENU_FILTERS,
        category: initialCategory ?? "all",
    });

    const [menuItems, setMenuItems] = useState<PublicMenuItem[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");

    useEffect(() => {
        let ignore = false;

        const fetchMenuItems =
            async (): Promise<void> => {
                try {
                    const items =
                        await getPublicMenuItems(
                            appliedFilters
                        );

                    if (!ignore) {
                        setMenuItems(items);
                    }

                } catch (error: unknown) {
                    if (!ignore) {
                        setErrorMessage(
                            error instanceof Error
                                ? error.message
                                : "Failed to retrieve menu items."
                        );
                    }

                } finally {
                    if (!ignore) {
                        setIsLoading(false);
                    }
                }
            };

        void fetchMenuItems();

        return () => {
            ignore = true;
        };

    }, [appliedFilters]);

    const handleFilterChange = (nextFilters: PublicMenuFilters): void => {
        setFilters(nextFilters);
    };

    const handleApplyFilters = (): void => {
        if (isLoading) {
            return;
        }

        const nextFilters: PublicMenuFilters = {
            ...filters,
            search: filters.search.trim(),
            location: filters.location.trim(),
        };

        setFilters(nextFilters);
        setIsLoading(true);
        setErrorMessage("");

        setAppliedFilters({
            ...nextFilters,
        });
    };

    const handleClearFilters = (): void => {
        if (isLoading) {
            return;
        }

        setFilters({
            ...DEFAULT_PUBLIC_MENU_FILTERS,
        });

        setIsLoading(true);
        setErrorMessage("");

        setAppliedFilters({
            ...DEFAULT_PUBLIC_MENU_FILTERS,
        });
    };

    const handleRetry = (): void => {
        if (isLoading) {
            return;
        }

        setIsLoading(true);
        setErrorMessage("");

        setAppliedFilters({
            ...appliedFilters,
        });
    };

    const hasActiveFilters = appliedFilters.search !== "" || appliedFilters.category !== "all" || appliedFilters.location !== "" || appliedFilters.sort !== "newest";

    return (
        <div className="space-y-8">
            <PublicMenuFilterBar
                filters={filters}
                onChange={handleFilterChange}
                onApply={handleApplyFilters}
                onClear={handleClearFilters}
                isLoading={isLoading}
            />

            <section
                aria-label="Menu results"
                aria-busy={isLoading}
                className="space-y-5"
            >

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-heading text-2xl font-semibold">
                        Discover our products
                    </h2>

                    <p
                        aria-live="polite"
                        className="text-sm text-muted-foreground"
                    >
                        {isLoading
                            ? "Finding products..."
                            : errorMessage
                                ? "Menu unavailable"
                                : `Showing ${menuItems.length} ${
                                    menuItems.length === 1
                                        ? "product"
                                        : "products"
                                }`}
                    </p>
                </div>

                {errorMessage ? (
                    <div
                        role="alert"
                        className="flex min-h-72 flex-col items-center justify-center rounded-3xl border bg-card p-8 text-center"
                    >
                        <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10">
                            <AlertCircle className="size-8 text-destructive" />
                        </div>

                        <h3 className="mt-5 font-heading text-xl font-semibold">
                            Unable to load the menu
                        </h3>

                        <p className="mt-2 max-w-md wrap-break-word text-sm text-muted-foreground">
                            {errorMessage}
                        </p>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleRetry}
                            className="mt-5 cursor-pointer rounded-full px-6"
                        >
                            <RefreshCw className="size-4" />
                            Try again
                        </Button>
                    </div>
                ) : (
                    <PublicMenuGrid
                        items={menuItems}
                        isLoading={isLoading}
                        hasActiveFilters={hasActiveFilters}
                        onClearFilters={handleClearFilters}
                    />

                )}
            </section>
        </div>
    );
}