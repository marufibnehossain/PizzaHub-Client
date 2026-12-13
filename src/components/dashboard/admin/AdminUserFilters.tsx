import { Search, X } from "lucide-react";
import { Input } from "../../ui/input";
import { Button } from "../../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import type { UserRoleFilter, UserAccountStatusFilter } from "../../../types/user-management";

interface AdminUserFiltersProps {
    search: string;
    role: UserRoleFilter;
    accountStatus: UserAccountStatusFilter;
    onSearchChange: (value: string) => void;
    onRoleChange: (value: UserRoleFilter) => void;
    onStatusChange: (value: UserAccountStatusFilter) => void;
    onReset: () => void;
}

const ROLE_OPTIONS = [
    { label: "All roles", value: "all" },
    { label: "Customers", value: "customer" },
    { label: "Vendors", value: "vendor" },
    { label: "Admins", value: "admin" },
];

const STATUS_OPTIONS = [
    { label: "All statuses", value: "all" },
    { label: "Active", value: "active" },
    { label: "Blocked", value: "blocked" },
];

export default function AdminUserFilters({ search, role, accountStatus, onSearchChange, onRoleChange, onStatusChange, onReset }: AdminUserFiltersProps) {
    const hasFilters = search.length > 0 || role !== "all" || accountStatus !== "all";
    return (
        <div className="flex flex-col gap-3 rounded-2xl border bg-card p-4 xl:flex-row">
            <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input value={search} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search name, email or business..." aria-label="Search users" className="h-11 rounded-xl pl-10" />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:flex">
                <Select items={ROLE_OPTIONS} value={role} onValueChange={(value) => {
                    if (value === "all" || value === "customer" || value === "vendor" || value === "admin") onRoleChange(value);
                }}>
                    <SelectTrigger aria-label="Filter by role" className="h-11 w-full rounded-xl sm:w-40">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {ROLE_OPTIONS.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
                    </SelectContent>
                </Select>
                <Select items={STATUS_OPTIONS} value={accountStatus} onValueChange={(value) => {
                    if (value === "all" || value === "active" || value === "blocked") onStatusChange(value);
                }}>
                    <SelectTrigger aria-label="Filter by account status" className="h-11 w-full rounded-xl sm:w-40">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {STATUS_OPTIONS.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
                    </SelectContent>
                </Select>
                {hasFilters && <Button type="button" variant="outline" onClick={onReset} className="col-span-2 h-11 cursor-pointer rounded-xl"><X className="size-4" /> Reset</Button>}
            </div>
        </div>
    );
}