"use client";

import { Search } from "lucide-react";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { MENU_CATEGORIES } from "../../../types/menu";
import type { MenuStatusFilter, MenuCategoryFilter } from "../../../types/menu";

interface AdminMenuFiltersProps {
    search: string;
    statusFilter: MenuStatusFilter;
    categoryFilter: MenuCategoryFilter;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: MenuStatusFilter) => void;
    onCategoryChange: (value: MenuCategoryFilter) => void;
}

export default function AdminMenuFilters({search, statusFilter, categoryFilter, onSearchChange, onStatusChange, onCategoryChange }: AdminMenuFiltersProps) {
    return (
        <div className="grid gap-3 border-t p-5 sm:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_170px_210px]">
            <div className="relative min-w-0 sm:col-span-2 xl:col-span-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                    type="search"
                    value={search}
                    onChange={(event) =>
                        onSearchChange(event.target.value)
                    }
                    placeholder="Search product or vendor..."
                    aria-label="Search marketplace menu items"
                    className="h-11 pl-9"
                />

            </div>

            <Select
                value={statusFilter}
                onValueChange={(
                    value: MenuStatusFilter | null
                ) => {
                    onStatusChange(value ?? "all");
                }}
            >

                <SelectTrigger
                    aria-label="Filter by product status"
                    className="w-full data-[size=default]:h-11"
                >
                    <SelectValue placeholder="All statuses" />
                </SelectTrigger>

                <SelectContent>

                    <SelectItem value="all">
                        All statuses
                    </SelectItem>

                    <SelectItem value="pending">
                        Pending
                    </SelectItem>

                    <SelectItem value="approved">
                        Approved
                    </SelectItem>

                    <SelectItem value="rejected">
                        Rejected
                    </SelectItem>

                    <SelectItem value="inactive">
                        Inactive
                    </SelectItem>

                </SelectContent>

            </Select>

            <Select
                value={categoryFilter}
                onValueChange={(
                    value: MenuCategoryFilter | null
                ) => {
                    onCategoryChange(value ?? "all");
                }}
            >

                <SelectTrigger
                    aria-label="Filter by product category"
                    className="w-full data-[size=default]:h-11"
                >
                    <SelectValue placeholder="All categories" />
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
    );
}