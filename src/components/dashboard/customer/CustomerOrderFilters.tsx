"use client";

import { Search, RotateCcw } from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ORDER_STATUSES, ORDER_STATUS_LABELS } from "../../../constants/order";
import type { OrderStatusFilter } from "../../../types/order";

interface CustomerOrderFiltersProps {
    search: string;
    status: OrderStatusFilter;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: OrderStatusFilter) => void;
    onClear: () => void;
}

export default function CustomerOrderFilters({ search, status, onSearchChange, onStatusChange, onClear }: CustomerOrderFiltersProps) {
    const handleStatusChange = (value: string | null): void => {
        const selectedStatus = ORDER_STATUSES.find((item) => item === value) || "all";
        onStatusChange(selectedStatus);
    };

    return (
        <div className="flex flex-col gap-3 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input type="search" aria-label="Search orders" placeholder="Search product, vendor or order ID..." value={search} onChange={(event) => onSearchChange(event.target.value)} className="h-11 rounded-xl pl-10" />
            </div>
            <Select value={status} onValueChange={handleStatusChange}>
                <SelectTrigger aria-label="Filter orders by status" className="h-11 w-full rounded-xl sm:w-44">
                    <SelectValue>{status === "all" ? "All statuses" : ORDER_STATUS_LABELS[status]}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="all">All statuses</SelectItem>
                    {ORDER_STATUSES.map((item) => (
                        <SelectItem key={item} value={item}>{ORDER_STATUS_LABELS[item]}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <Button type="button" variant="outline" onClick={onClear} className="h-11 cursor-pointer rounded-xl px-4">
                <RotateCcw className="size-4" />
                Clear
            </Button>
        </div>
    );
}