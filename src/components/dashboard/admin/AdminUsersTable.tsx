import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import UserRoleBadge from "../../shared/UserRoleBadge";
import AccountStatusBadge from "../../shared/AccountStatusBadge";
import AdminUserActions from "./AdminUserActions";
import { formatDate } from "../../../lib/format";
import type { AdminUser, AdminUserAction } from "../../../types/user-management";

interface AdminUsersTableProps {
    users: AdminUser[];
    onAction: (user: AdminUser, action: AdminUserAction) => void;
}

export default function AdminUsersTable({ users, onAction }: AdminUsersTableProps) {
    return (
        <div className="overflow-hidden rounded-2xl border bg-card">
            <Table>
                <TableHeader>
                    <TableRow className="bg-muted/60">
                        <TableHead className="pl-5">User</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Subscription</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead className="pr-5 text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => (
                        <TableRow key={user._id}>
                            <TableCell className="py-4 pl-5">
                                <div className="flex items-center gap-3">
                                    <Avatar className="size-10 shrink-0">
                                        <AvatarImage src={user.image || undefined} alt={user.name} />
                                        <AvatarFallback className="bg-primary/10 font-medium text-primary">{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0">
                                        <p className="font-medium">{user.name}</p>
                                        <p className="text-xs text-muted-foreground">{user.email}</p>
                                        {user.businessName && user.role === "vendor" && <p className="mt-1 text-xs text-muted-foreground">{user.businessName}</p>}
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell><UserRoleBadge role={user.role} /></TableCell>
                            <TableCell><AccountStatusBadge isBlocked={user.isBlocked} /></TableCell>
                            <TableCell>
                                {user.role === "vendor" ? (
                                    <div>
                                        <p className={`text-sm font-medium capitalize ${user.subscriptionPlan === "premium" ? "text-premium" : "text-muted-foreground"}`}>{user.subscriptionPlan || "Free"}</p>
                                        {user.subscriptionExpiresAt && <p className="mt-1 whitespace-nowrap text-xs text-muted-foreground">Until {formatDate(user.subscriptionExpiresAt)}</p>}
                                    </div>
                                ) : <span className="text-muted-foreground">—</span>}
                            </TableCell>
                            <TableCell className="whitespace-nowrap text-sm text-muted-foreground">{formatDate(user.createdAt)}</TableCell>
                            <TableCell className="pr-5 text-right"><AdminUserActions user={user} onAction={onAction} /></TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}