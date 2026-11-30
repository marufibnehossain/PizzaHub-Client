"use client";

import { useRouter } from "next/navigation";
import { Ellipsis, Pencil, Eye, EyeOff, Trash2 } from "lucide-react";
import { Button } from "../../ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "../../ui/dropdown-menu";
import type { MenuItem, MenuManagementAction } from "../../../types/menu";

interface MenuItemActionsProps {
    item: MenuItem;
    onAction: (
        item: MenuItem,
        action: MenuManagementAction
    ) => void;
}

export default function MenuItemActions({ item, onAction }: MenuItemActionsProps) {
    const router = useRouter();

    const canDeactivate = item.status === "approved" || item.status === "pending";

    const canResubmit = item.status === "inactive";

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                render={
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Manage ${item.itemName}`}
                        className="cursor-pointer"
                    />
                }
            >
                <Ellipsis className="size-5" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
                align="end"
                className="w-48"
            >
                <DropdownMenuItem
                    onClick={() =>
                        router.push(
                            `/dashboard/vendor/menu/${item._id}/edit`
                        )
                    }
                    className="cursor-pointer"
                >
                    <Pencil className="size-4" />
                    Edit item
                </DropdownMenuItem>

                {canDeactivate && (
                    <DropdownMenuItem
                        onClick={() =>
                            onAction(item, "deactivate")
                        }
                        className="cursor-pointer"
                    >
                        <EyeOff className="size-4" />
                        Set as inactive
                    </DropdownMenuItem>
                )}

                {canResubmit && (
                    <DropdownMenuItem
                        onClick={() => {onAction(item, "resubmit");}}
                        className="cursor-pointer"
                    >
                        <Eye className="size-4" />
                        Submit for approval
                    </DropdownMenuItem>
                )}

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    onClick={() => {onAction(item, "delete");}}
                    className="cursor-pointer text-destructive focus:text-destructive"
                >
                    <Trash2 className="size-4" />
                    Delete item
                </DropdownMenuItem>

            </DropdownMenuContent>

        </DropdownMenu>
    );
}