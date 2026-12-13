import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import UserRoleBadge from "../../shared/UserRoleBadge";
import AccountStatusBadge from "../../shared/AccountStatusBadge";
import AdminUserActions from "./AdminUserActions";
import { formatDate } from "../../../lib/format";
import type { AdminUser, AdminUserAction } from "../../../types/user-management";

interface AdminUserCardsProps {
    users: AdminUser[];
    onAction: (user: AdminUser, action: AdminUserAction) => void;
}

export default function AdminUserCards({ users, onAction }: AdminUserCardsProps) {
    return (
        <div className="grid gap-3 sm:grid-cols-2">
            {users.map((user) => (
                <article key={user._id} className="space-y-4 rounded-2xl border bg-card p-4">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-3">
                            <Avatar className="size-11 shrink-0">
                                <AvatarImage src={user.image || undefined} alt={user.name} />
                                <AvatarFallback className="bg-primary/10 font-medium text-primary">{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                                <p className="wrap-break-word font-medium">{user.name}</p>
                                <p className="wrap-break-word text-xs text-muted-foreground">{user.email}</p>
                            </div>
                        </div>
                        <div className="shrink-0"><AdminUserActions user={user} onAction={onAction} /></div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <UserRoleBadge role={user.role} />
                        <AccountStatusBadge isBlocked={user.isBlocked} />
                    </div>
                    {user.businessName && user.role === "vendor" && <p className="text-sm text-muted-foreground">Business: {user.businessName}</p>}
                    <div className="space-y-2 border-t pt-3 text-sm">
                        <div className="flex justify-between gap-3">
                            <span className="text-muted-foreground">Joined</span>
                            <span className="font-medium">{formatDate(user.createdAt)}</span>
                        </div>
                        {user.role === "vendor" && (
                            <>
                                <div className="flex justify-between gap-3">
                                    <span className="text-muted-foreground">Subscription</span>
                                    <span className={`font-medium capitalize ${user.subscriptionPlan === "premium" ? "text-premium" : ""}`}>{user.subscriptionPlan || "Free"}</span>
                                </div>
                                {user.subscriptionExpiresAt && (
                                    <div className="flex justify-between gap-3">
                                        <span className="text-muted-foreground">Expires</span>
                                        <span className="font-medium">{formatDate(user.subscriptionExpiresAt)}</span>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </article>
            ))}
        </div>
    );
}