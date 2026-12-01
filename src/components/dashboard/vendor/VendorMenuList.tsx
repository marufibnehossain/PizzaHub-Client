"use client";

import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import Link from "next/link";
import { Search, RefreshCw, LoaderCircle, AlertCircle, Pizza, SearchX, Plus } from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Skeleton } from "../../ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import VendorSubscriptionCard from "./VendorSubscriptionCard";
import MenuStatisticsCards from "../../shared/MenuStatisticsCards";
import VendorMenuTable from "./VendorMenuTable";
import VendorMenuCards from "./VendorMenuCards";
import { getMyMenuItems, deleteMenuItem, changeMenuAvailability } from "../../../lib/api/menu";
import { getVendorSubscription } from "../../../lib/api/subscription";
import type { MenuItem, MenuStatusFilter, MenuManagementAction } from "../../../types/menu";
import type { SubscriptionInfo } from "../../../types/subscription";
import { toast } from "sonner";
import MenuActionDialog from "./MenuActionDialog";

export default function VendorMenuList() {
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
    const [subscription, setSubscription] = useState<SubscriptionInfo | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [search, setSearch] = useState<string>("");
    const [statusFilter, setStatusFilter] = useState<MenuStatusFilter>("all");
    const [refreshCount, setRefreshCount] = useState<number>(0);
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
    const [selectedAction, setSelectedAction] = useState<MenuManagementAction | null>(null);
    const [isProcessing, setIsProcessing] = useState<boolean>(false);

    useEffect(() => {
        let ignore = false;

        const fetchMenuData = async (): Promise<void> => {
            try {
                const [items, subscriptionInfo] =
                    await Promise.all([
                        getMyMenuItems(),
                        getVendorSubscription(),
                    ]);

                if (!ignore) {
                    setMenuItems(items);
                    setSubscription(subscriptionInfo);
                }

            } catch (error: unknown) {
                if (!ignore) {
                    setErrorMessage(
                        error instanceof Error
                            ? error.message
                            : "Failed to retrieve menu data."
                    );
                }

            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        };

        void fetchMenuData();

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

    const handleAction = (item: MenuItem, action: MenuManagementAction): void => {
        if (isProcessing) {
            return;
        }

        setSelectedItem(item);
        setSelectedAction(action);
    };
    
    const closeActionDialog = (): void => {
        setSelectedItem(null);
        setSelectedAction(null);
    };
    
    const handleConfirmAction = async (): Promise<void> => {
        if (!selectedItem || !selectedAction || isProcessing) {
            return;
        }

        setIsProcessing(true);

        try {
            if (selectedAction === "delete") {
                const message = await deleteMenuItem(
                    selectedItem._id
                );

                toast.success(message);

            } else {
                await changeMenuAvailability(
                    selectedItem._id,
                    selectedAction
                );

                toast.success(
                    selectedAction === "deactivate"
                        ? "Menu item deactivated successfully."
                        : "Menu item submitted for approval."
                );
            }

            closeActionDialog();

            handleRefresh();

        } catch (error: unknown) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Unable to complete the requested action."
            );

        } finally {
            setIsProcessing(false);
        }
    };

    const handleSearchChange = (
        event: ChangeEvent<HTMLInputElement>
    ): void => {
        setSearch(event.target.value);
    };

    const handleStatusChange = (
        value: MenuStatusFilter | null
    ): void => {
        setStatusFilter(value ?? "all");
    };

    const clearFilters = (): void => {
        setSearch("");
        setStatusFilter("all");
    };

    const searchTerm = search.trim().toLowerCase();

    const filteredItems = menuItems.filter((item) => {
        const matchesSearch = item.itemName.toLowerCase().includes(searchTerm) || item.category.toLowerCase().includes(searchTerm) || item.location.toLowerCase().includes(searchTerm);

        const matchesStatus = statusFilter === "all" || item.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    if (isLoading) {
        return (
            <div
                role="status"
                aria-label="Loading menu items"
                className="space-y-6"
            >
                <Skeleton className="h-32 w-full rounded-2xl" />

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

                    <Skeleton className="h-6 w-36" />

                    <Skeleton className="h-11 w-full" />

                    {Array.from({ length: 3 }).map(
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
                            </div>
                        )
                    )}

                </div>

                <span className="sr-only">
                    Loading your menu information...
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
                    Unable to load your menu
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
        <div className="space-y-6">
            {subscription && (
                <VendorSubscriptionCard
                    subscription={subscription}
                />
            )}
            <MenuStatisticsCards
                menuItems={menuItems}
            />
            <section className="overflow-hidden rounded-2xl border bg-card">
                <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                    <div>
                        <h2 className="font-heading text-xl font-semibold">Menu items</h2>
                        <p className="mt-1 text-sm text-muted-foreground">View and monitor your submitted products.</p>
                    </div>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleRefresh}
                        disabled={isLoading}
                        className="cursor-pointer"
                    >
                        {isLoading ? (
                            <LoaderCircle className="size-4 animate-spin" />
                        ) : (
                            <RefreshCw className="size-4" />
                        )}

                        Refresh
                    </Button>
                </div>
                
                <div className="flex flex-col gap-3 border-t p-5 sm:flex-row">
                    <div className="relative min-w-0 flex-1">
                        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            type="search"
                            value={search}
                            onChange={handleSearchChange}
                            placeholder="Search name, category or location..."
                            aria-label="Search menu items"
                            className="h-11 pl-9"
                        />
                    </div>
                    <Select
                        value={statusFilter}
                        onValueChange={handleStatusChange}
                    >
                        <SelectTrigger
                            aria-label="Filter menu items by status"
                            className="h-11 w-full data-[size=default]:h-11 sm:w-44"
                        >
                            <SelectValue
                                placeholder="All statuses"
                            />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">
                                All statuses
                            </SelectItem>
                            <SelectItem value="approved">
                                Approved
                            </SelectItem>
                            <SelectItem value="pending">
                                Pending
                            </SelectItem>
                            <SelectItem value="rejected">
                                Rejected
                            </SelectItem>
                            <SelectItem value="inactive">
                                Inactive
                            </SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {menuItems.length === 0 ? (
                    <div className="flex min-h-72 flex-col items-center justify-center border-t p-8 text-center">
                        <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10">
                            <Pizza className="size-8 text-primary" />
                        </div>
                        <h3 className="mt-5 font-heading text-xl font-semibold">Your menu is empty</h3>
                        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                            Add your first delicious creation
                            and start building your PizzaHub menu.
                        </p>
                        <Link
                            href="/dashboard/vendor/add-item"
                            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                            <Plus className="size-4" />
                            Add your first item
                        </Link>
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
                            Try a different search term or
                            change your selected status.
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
                        <VendorMenuTable
                            menuItems={filteredItems}
                            onAction={handleAction}
                        />
                        <VendorMenuCards
                            menuItems={filteredItems}
                            onAction={handleAction}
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
                    {(search || statusFilter !== "all") && (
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
            <MenuActionDialog
                item={selectedItem}
                action={selectedAction}
                isProcessing={isProcessing}
                onClose={closeActionDialog}
                onConfirm={handleConfirmAction}
            />
        </div>
    );
}