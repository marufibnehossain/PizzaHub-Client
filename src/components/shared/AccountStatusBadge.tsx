interface AccountStatusBadgeProps {
    isBlocked: boolean;
}

export default function AccountStatusBadge({ isBlocked }: AccountStatusBadgeProps) {
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${isBlocked ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success"}`}>
            <span className="size-1.5 rounded-full bg-current" />
            {isBlocked ? "Blocked" : "Active"}
        </span>
    );
}