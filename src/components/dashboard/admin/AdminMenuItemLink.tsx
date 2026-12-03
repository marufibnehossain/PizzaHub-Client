import Link from "next/link";
import { Eye, ClipboardCheck } from "lucide-react";
import type { AdminMenuItem } from "../../../types/menu";

interface AdminMenuItemLinkProps {
    item: AdminMenuItem;
}

export default function AdminMenuItemLink({ item }: AdminMenuItemLinkProps) {
    const isPending = item.status === "pending";

    const Icon = isPending ? ClipboardCheck : Eye;

    return (
        <Link
            href={`/dashboard/admin/menu/${item._id}`}
            className={`inline-flex min-h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                isPending
                    ? "bg-primary/10 text-primary hover:bg-primary/20"
                    : "border bg-background text-foreground hover:bg-muted"
            }`}
        >
            <Icon className="size-4" />

            {isPending ? "Review item" : "View details"}
        </Link>
    );
}