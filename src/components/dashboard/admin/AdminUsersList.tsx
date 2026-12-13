"use client";

import { useEffect, useState } from "react";
import { AlertCircle, RefreshCw, UsersRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";
import UserStatisticsCards from "./UserStatisticsCards";
import AdminUserFilters from "./AdminUserFilters";
import AdminUsersTable from "./AdminUsersTable";
import AdminUserCards from "./AdminUserCards";
import AdminUserActionDialog from "./AdminUserActionDialog";
import { getAdminUsers, updateAdminUserRole, updateAdminUserBlock } from "../../../lib/api/admin-users";
import type { AdminUser, AdminUserStatistics, UserRoleFilter, UserAccountStatusFilter, AdminUserAction, SelectedAdminUserAction, ManageableUserRole } from "../../../types/user-management";

export default function AdminUsersList() {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [search, setSearch] = useState<string>("");
    const [roleFilter, setRoleFilter] = useState<UserRoleFilter>("all");
    const [statusFilter, setStatusFilter] = useState<UserAccountStatusFilter>("all");
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [refreshCount, setRefreshCount] = useState<number>(0);
    const [selection, setSelection] = useState<SelectedAdminUserAction | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [actionError, setActionError] = useState<string>("");

    useEffect(() => {
        let ignore = false;
        const loadUsers = async (): Promise<void> => {
            try {
                const result = await getAdminUsers();
                if (!ignore) setUsers(result);
            } catch (error: unknown) {
                if (!ignore) setErrorMessage(error instanceof Error ? error.message : "Unable to retrieve users.");
            } finally {
                if (!ignore) setIsLoading(false);
            }
        };
        void loadUsers();
        return () => {
            ignore = true;
        };
    }, [refreshCount]);

    const statistics: AdminUserStatistics = {
        total: users.length,
        customers: users.filter((user) => user.role === "customer").length,
        vendors: users.filter((user) => user.role === "vendor").length,
        admins: users.filter((user) => user.role === "admin").length,
        blocked: users.filter((user) => user.isBlocked).length,
    };

    const searchText = search.trim().toLowerCase();
    const filteredUsers = users.filter((user) => {
        const matchesSearch = user.name.toLowerCase().includes(searchText) || user.email.toLowerCase().includes(searchText) || (user.businessName || "").toLowerCase().includes(searchText);
        const matchesRole = roleFilter === "all" || user.role === roleFilter;
        const matchesStatus = statusFilter === "all" || (statusFilter === "blocked" ? user.isBlocked : !user.isBlocked);
        return matchesSearch && matchesRole && matchesStatus;
    });

    const handleReset = (): void => {
        setSearch("");
        setRoleFilter("all");
        setStatusFilter("all");
    };

    const handleRefresh = (): void => {
        setErrorMessage("");
        setIsLoading(true);
        setRefreshCount((previousCount) => previousCount + 1);
    };

    const handleAction = (user: AdminUser, action: AdminUserAction): void => {
        if (user.role === "admin" || isSubmitting) return;
        setActionError("");
        setSelection({ user, action });
    };

    const handleCloseDialog = (): void => {
        if (isSubmitting) return;
        setSelection(null);
        setActionError("");
    };

    const handleConfirm = async (): Promise<void> => {
        if (!selection || isSubmitting || selection.user.role === "admin") return;
        const { user, action } = selection;
        setIsSubmitting(true);
        setActionError("");
        try {
            if (action === "change-role") {
                const role: ManageableUserRole = user.role === "customer" ? "vendor" : "customer";
                await updateAdminUserRole(user._id, { role });
                toast.success("User role updated successfully.");
            } else {
                const isBlocked = action === "block";
                await updateAdminUserBlock(user._id, { isBlocked });
                toast.success(isBlocked ? "User blocked successfully." : "User unblocked successfully.");
            }
            setSelection(null);
            handleRefresh();
        } catch (error: unknown) {
            const message = error instanceof Error ? error.message : "Unable to update user.";
            setActionError(message);
            toast.error(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div role="status" aria-label="Loading registered users" className="space-y-5">
                <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                    {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-28 rounded-2xl" />)}
                </div>
                <Skeleton className="h-20 rounded-2xl" />
                {Array.from({ length: 5 }, (_, index) => <Skeleton key={index} className="h-20 rounded-xl" />)}
            </div>
        );
    }

    if (errorMessage) {
        return (
            <div role="alert" className="flex min-h-80 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                <AlertCircle className="size-10 text-destructive" />
                <h2 className="mt-4 font-heading text-xl font-semibold">Unable to load users</h2>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">{errorMessage}</p>
                <Button type="button" onClick={handleRefresh} className="mt-5 cursor-pointer rounded-full"><RefreshCw className="size-4" /> Try again</Button>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            <UserStatisticsCards statistics={statistics} />
            <AdminUserFilters search={search} role={roleFilter} accountStatus={statusFilter} onSearchChange={setSearch} onRoleChange={setRoleFilter} onStatusChange={setStatusFilter} onReset={handleReset} />
            <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">Showing {filteredUsers.length} of {users.length} users</p>
                <Button type="button" variant="outline" size="sm" onClick={handleRefresh} disabled={isSubmitting} className="cursor-pointer rounded-full"><RefreshCw className="size-4" /> Refresh</Button>
            </div>
            {filteredUsers.length === 0 ? (
                <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center">
                    <div className="flex size-16 items-center justify-center rounded-full bg-secondary">
                        <UsersRound className="size-8 text-muted-foreground" />
                    </div>
                    <h2 className="mt-4 font-heading text-xl font-semibold">No users found</h2>
                    <p className="mt-2 max-w-sm text-sm text-muted-foreground">{users.length === 0 ? "There are no registered users to display." : "No registered users match your current search and filters."}</p>
                    {users.length > 0 && <Button type="button" variant="outline" onClick={handleReset} className="mt-4 cursor-pointer rounded-full">Reset filters</Button>}
                </div>
            ) : (
                <>
                    <div className="hidden xl:block"><AdminUsersTable users={filteredUsers} onAction={handleAction} /></div>
                    <div className="xl:hidden"><AdminUserCards users={filteredUsers} onAction={handleAction} /></div>
                </>
            )}
            {selection && <AdminUserActionDialog selection={selection} isSubmitting={isSubmitting} errorMessage={actionError} onClose={handleCloseDialog} onConfirm={handleConfirm} />}
        </div>
    );
}