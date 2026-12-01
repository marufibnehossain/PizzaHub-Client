"use client";

import { useEffect, useState } from "react";
import { RefreshCw, AlertCircle, Pizza, SearchX } from "lucide-react";
import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";
import MenuStatisticsCards from "../../shared/MenuStatisticsCards";
import AdminMenuFilters from "./AdminMenuFilters";
import AdminMenuTable from "./AdminMenuTable";
import AdminMenuCards from "./AdminMenuCards";
import { getAdminMenuItems } from "../../../lib/api/admin";
import type { AdminMenuItem, MenuStatusFilter, MenuCategoryFilter } from "../../../types/menu";

export default function AdminMenuList() {
    const [menuItems, setMenuItems] = useState<AdminMenuItem[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [search, setSearch] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<MenuStatusFilter>("all");
    const [categoryFilter, setCategoryFilter] = useState<MenuCategoryFilter>("all");
    const [refreshCount, setRefreshCount] = useState<number>(0);

    useEffect(() => {
        let ignore = false;

        const fetchMenuItems = async (): Promise<void> => {
            try {
                const items =
                    await getAdminMenuItems();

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

    }, [refreshCount]);

    const handleRefresh = (): void => {
        if (isLoading) {
            return;
        }

        setIsLoading(true);
        setErrorMessage("");

        setRefreshCount((previousCount) => previousCount + 1);
    };

    const clearFilters = (): void => {
        setSearch("");
        setStatusFilter("all");
        setCategoryFilter("all");
    };

    const searchTerm =
        search.trim().toLowerCase();

    const filteredItems = menuItems.filter((item) => {
        const matchesSearch =
            item.itemName
                .toLowerCase()
                .includes(searchTerm) ||

            item.category
                .toLowerCase()
                .includes(searchTerm) ||

            item.location
                .toLowerCase()
                .includes(searchTerm) ||

            (item.vendor?.name || "")
                .toLowerCase()
                .includes(searchTerm) ||

            (item.vendor?.email || "")
                .toLowerCase()
                .includes(searchTerm) ||

            (item.vendor?.businessName || "")
                .toLowerCase()
                .includes(searchTerm);

        const matchesStatus =
            statusFilter === "all" ||
            item.status === statusFilter;

        const matchesCategory =
            categoryFilter === "all" ||
            item.category === categoryFilter;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesCategory
        );
    });

    const hasActiveFilters =
        search.trim() !== "" ||
        statusFilter !== "all" ||
        categoryFilter !== "all";

    if (isLoading) {
        return (
            <div
                role="status"
                aria-label="Loading marketplace menu"
                className="space-y-6"
            >

                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">

                    {Array.from({ length: 5 }).map(
                        (_, index) => (
                            <Skeleton
                                key={index}
                                className="h-36 rounded-2xl"
                            />
                        )
                    )}

                </div>

                <div className="space-y-4 rounded-2xl border bg-card p-5">

                    <Skeleton className="h-6 w-40" />

                    <Skeleton className="h-11 w-full" />

                    {Array.from({ length: 4 }).map(
                        (_, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-4 border-t pt-4"
                            >

                                <Skeleton className="size-16 shrink-0 rounded-xl" />

                                <div className="flex-1 space-y-2">
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="h-3 w-1/2" />
                                </div>

                                <Skeleton className="hidden h-5 w-20 md:block" />

                            </div>
                        )
                    )}

                </div>

                <span className="sr-only">
                    Loading marketplace menu items...
                </span>

            </div>
        );
    }

    if (errorMessage) {
        return (
            <section
                role="alert"
                className="flex min-h-72 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center"
            >

                <div className="flex size-16 items-center justify-center rounded-2xl bg-destructive/10">

                    <AlertCircle className="size-8 text-destructive" />

                </div>

                <h2 className="mt-5 font-heading text-xl font-semibold">
                    Unable to load marketplace menu
                </h2>

                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                    {errorMessage}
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
        <div className="min-w-0 space-y-6">

            <MenuStatisticsCards
                menuItems={menuItems}
            />

            <section className="min-w-0 overflow-hidden rounded-2xl border bg-card">

                <div className="flex flex-wrap items-center justify-between gap-4 p-5">

                    <div>

                        <h2 className="font-heading text-xl font-semibold">
                            All menu items
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Monitor products submitted by all
                            marketplace vendors.
                        </p>

                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleRefresh}
                        className="cursor-pointer"
                    >
                        <RefreshCw className="size-4" />
                        Refresh
                    </Button>

                </div>

                <AdminMenuFilters
                    search={search}
                    statusFilter={statusFilter}
                    categoryFilter={categoryFilter}
                    onSearchChange={setSearch}
                    onStatusChange={setStatusFilter}
                    onCategoryChange={setCategoryFilter}
                />

                {menuItems.length === 0 ? (

                    <div className="flex min-h-72 flex-col items-center justify-center border-t p-8 text-center">

                        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10">

                            <Pizza className="size-8 text-primary" />

                        </div>

                        <h3 className="mt-5 font-heading text-xl font-semibold">
                            No menu items yet
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                            Products will appear here when
                            vendors start submitting their
                            menu items.
                        </p>

                    </div>

                ) : filteredItems.length === 0 ? (

                    <div className="flex min-h-72 flex-col items-center justify-center border-t p-8 text-center">

                        <div className="flex size-16 items-center justify-center rounded-2xl bg-secondary">

                            <SearchX className="size-8 text-muted-foreground" />

                        </div>

                        <h3 className="mt-5 font-heading text-xl font-semibold">
                            No matching menu items
                        </h3>

                        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                            Try another search term or
                            change your selected filters.
                        </p>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={clearFilters}
                            className="mt-5 cursor-pointer rounded-full px-6"
                        >
                            Clear filters
                        </Button>

                    </div>

                ) : (

                    <>
                        <AdminMenuTable
                            menuItems={filteredItems}
                        />

                        <AdminMenuCards
                            menuItems={filteredItems}
                        />
                    </>

                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4">

                    <p
                        aria-live="polite"
                        className="text-sm text-muted-foreground"
                    >
                        Showing {filteredItems.length} of{" "}
                        {menuItems.length} menu items
                    </p>

                    {hasActiveFilters && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={clearFilters}
                            className="cursor-pointer"
                        >
                            Clear filters
                        </Button>
                    )}

                </div>

            </section>

        </div>
    );
}