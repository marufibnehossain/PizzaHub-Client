"use client";

import type {
    FormEvent,
} from "react";

import {
    Search,
    MapPin,
    SlidersHorizontal,
    RotateCcw,
} from "lucide-react";

import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../ui/select";

import {
    MENU_CATEGORIES,
} from "../../../types/menu";

import type {
    PublicMenuFilters,
    PublicMenuSort,
    MenuCategoryFilter,
} from "../../../types/menu";

import {
    PUBLIC_MENU_SORT_OPTIONS,
} from "../../../constants/public-menu";

interface PublicMenuFilterBarProps {
    filters: PublicMenuFilters;
    onChange: (filters: PublicMenuFilters) => void;
    onApply: () => void;
    onClear: () => void;
    isLoading: boolean;
}

export default function PublicMenuFilterBar({ filters, onChange, onApply, onClear, isLoading }: PublicMenuFilterBarProps) {

    const handleCategoryChange = (value: string | null): void => {
        const category: MenuCategoryFilter = MENU_CATEGORIES.find((item) => item === value) || "all";

        onChange({
            ...filters,
            category,
        });
    };

    const handleSortChange = (
        value: string | null
    ): void => {
        const sort: PublicMenuSort =
            PUBLIC_MENU_SORT_OPTIONS.find(
                (option) => option.value === value
            )?.value || "newest";

        onChange({
            ...filters,
            sort,
        });
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
        event.preventDefault();

        if (!isLoading) {
            onApply();
        }
    };

    const selectedSortLabel = PUBLIC_MENU_SORT_OPTIONS.find((option) => option.value === filters.sort)?.label || "Newest first";

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-3xl border bg-card p-4 md:p-6"
        >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <SlidersHorizontal className="size-5 text-primary" />
                    <h2 className="font-heading text-lg font-semibold">
                        Find your favorite
                    </h2>
                </div>

                <Button
                    type="button"
                    variant="ghost"
                    onClick={onClear}
                    disabled={isLoading}
                    className="cursor-pointer rounded-full text-muted-foreground hover:text-primary"
                >
                    <RotateCcw className="size-4" />
                    Clear filters
                </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="min-w-0 space-y-2">
                    <Label htmlFor="menu-search">
                        Search
                    </Label>
                    <div className="relative">
                        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            id="menu-search"
                            type="search"
                            placeholder="Search food..."
                            value={filters.search}
                            maxLength={100}
                            disabled={isLoading}
                            onChange={(event) =>
                                onChange({
                                    ...filters,
                                    search: event.target.value,
                                })
                            }
                            className="h-11 rounded-xl pl-10"
                        />
                    </div>
                </div>

                <div className="min-w-0 space-y-2">
                    <Label htmlFor="menu-category">
                        Category
                    </Label>
                    <Select
                        value={filters.category}
                        onValueChange={handleCategoryChange}
                        disabled={isLoading}
                    >
                        <SelectTrigger
                            id="menu-category"
                            className="h-11 w-full rounded-xl"
                        >
                            <SelectValue>
                                {filters.category === "all"
                                    ? "All categories"
                                    : filters.category}
                            </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                            <SelectItem value="all">
                                All categories
                            </SelectItem>
                            {MENU_CATEGORIES.map((category) => (
                                <SelectItem
                                    key={category}
                                    value={category}
                                >
                                    {category}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="min-w-0 space-y-2">
                    <Label htmlFor="menu-location">
                        Location
                    </Label>
                    <div className="relative">
                        <MapPin className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            id="menu-location"
                            placeholder="e.g. Chattogram"
                            value={filters.location}
                            maxLength={100}
                            disabled={isLoading}
                            onChange={(event) =>
                                onChange({
                                    ...filters,
                                    location: event.target.value,
                                })
                            }
                            className="h-11 rounded-xl pl-10"
                        />
                    </div>
                </div>

                <div className="min-w-0 space-y-2">
                    <Label htmlFor="menu-sort">
                        Sort by
                    </Label>
                    <Select
                        value={filters.sort}
                        onValueChange={handleSortChange}
                        disabled={isLoading}
                    >
                        <SelectTrigger
                            id="menu-sort"
                            className="h-11 w-full rounded-xl"
                        >
                            <SelectValue>
                                {selectedSortLabel}
                            </SelectValue>
                        </SelectTrigger>

                        <SelectContent>
                            {PUBLIC_MENU_SORT_OPTIONS.map((option) => (
                                <SelectItem
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="mt-5 flex justify-end">
                <Button
                    type="submit"
                    disabled={isLoading}
                    className="h-11 w-full cursor-pointer rounded-full px-6 sm:w-auto"
                >
                    <Search className="size-4" />

                    {isLoading
                        ? "Loading..."
                        : "Apply filters"}
                </Button>
            </div>
        </form>
    );
}