import { ShieldCheck, Store, UserRound } from "lucide-react";
import type { UserRole } from "../../types/auth";

interface UserRoleBadgeProps {
    role: UserRole;
}

const ROLE_CONFIG = {
    admin: { label: "Admin", icon: ShieldCheck, className: "bg-primary/10 text-primary" },
    vendor: { label: "Vendor", icon: Store, className: "bg-info/10 text-info" },
    customer: { label: "Customer", icon: UserRound, className: "bg-secondary text-secondary-foreground" },
};

export default function UserRoleBadge({ role }: UserRoleBadgeProps) {
    const config = ROLE_CONFIG[role];
    const Icon = config.icon;
    return (
        <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${config.className}`}>
            <Icon className="size-3.5" />
            {config.label}
        </span>
    );
}