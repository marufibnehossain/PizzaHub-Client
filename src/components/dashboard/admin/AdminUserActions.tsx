import { EllipsisVertical, UserRoundCog, ShieldOff, ShieldCheck, LockKeyhole } from "lucide-react";
import { Button } from "../../ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../ui/dropdown-menu";
import type { AdminUserActionsProps } from "../../../types/user-management";

export default function AdminUserActions({ user, onAction }: AdminUserActionsProps) {
    if (user.role === "admin") {
        return <span title="Admin accounts are protected" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><LockKeyhole className="size-3.5" /> Protected</span>;
    }
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button type="button" variant="ghost" size="icon" aria-label={`Manage ${user.name}`} className="cursor-pointer rounded-full" />}>
                <EllipsisVertical className="size-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => onAction(user, "change-role")} className="cursor-pointer">
                    <UserRoundCog className="size-4" />
                    Change role
                </DropdownMenuItem>
                {user.isBlocked ? (
                    <DropdownMenuItem onClick={() => onAction(user, "unblock")} className="cursor-pointer text-success">
                        <ShieldCheck className="size-4" />
                        Unblock user
                    </DropdownMenuItem>
                ) : (
                    <DropdownMenuItem onClick={() => onAction(user, "block")} className="cursor-pointer text-destructive">
                        <ShieldOff className="size-4" />
                        Block user
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}