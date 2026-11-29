import type { MenuStatus } from "../../types/menu";

interface MenuStatusBadgeProps {
    status: MenuStatus;
}

const STATUS_STYLES: Record<MenuStatus, string> = {
    approved: "bg-success/10 text-success",
    pending: "bg-warning/10 text-warning",
    rejected: "bg-destructive/10 text-destructive",
    inactive: "bg-muted text-muted-foreground",
};

export default function MenuStatusBadge({ status }: MenuStatusBadgeProps) {
    return (
        <span className={`inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[status]}`}>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current"/>
            {status}
        </span>
    );
}