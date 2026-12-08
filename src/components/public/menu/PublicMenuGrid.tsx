import { Pizza } from "lucide-react";

import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";

import PublicMenuCard from "./PublicMenuCard";

import type {
    PublicMenuItem,
} from "../../../types/menu";

interface PublicMenuGridProps {
    items: PublicMenuItem[];
    isLoading: boolean;
    hasActiveFilters: boolean;
    onClearFilters: () => void;
}

export default function PublicMenuGrid({ items, isLoading, hasActiveFilters, onClearFilters }: PublicMenuGridProps) {
    if (isLoading) {
        return (
            <div
                role="status"
                aria-label="Loading menu items"
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
                {Array.from({ length: 8 }).map((_, index) => (
                    <div
                        key={index}
                        className="space-y-4 rounded-3xl border bg-card p-3"
                    >
                        <Skeleton className="aspect-square w-full rounded-2xl" />
                        <div className="space-y-3 px-2 pb-3">
                            <Skeleton className="h-3 w-24" />
                            <Skeleton className="h-6 w-3/4" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-2/3" />
                            <Skeleton className="h-4 w-1/2" />
                            <Skeleton className="mt-5 h-7 w-20" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <section className="flex min-h-80 flex-col items-center justify-center rounded-3xl border bg-secondary p-8 text-center">
                <div className="flex size-20 items-center justify-center rounded-full bg-primary/10">
                    <Pizza className="size-10 text-primary" />
                </div>

                <h2 className="mt-6 font-heading text-2xl font-semibold">
                    {hasActiveFilters
                        ? "No matching menu items"
                        : "No menu items available"}
                </h2>

                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                    {hasActiveFilters
                        ? "Try a different search or adjust your filters to discover more products."
                        : "Check back when new products become available from our local vendors."}
                </p>

                {hasActiveFilters && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClearFilters}
                        className="mt-6 cursor-pointer rounded-full px-6"
                    >
                        Clear filters
                    </Button>
                )}
            </section>
        );
    }

    return (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
                <PublicMenuCard
                    key={item._id}
                    item={item}
                />
            ))}
        </div>
    );
}