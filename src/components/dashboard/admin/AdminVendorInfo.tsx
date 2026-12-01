import { Store } from "lucide-react";
import type { MenuVendorInfo } from "../../../types/menu";

interface AdminVendorInfoProps {
    vendor: MenuVendorInfo | null;
}

export default function AdminVendorInfo({ vendor }: AdminVendorInfoProps) {
    if (!vendor) {
        return (
            <div className="flex items-start gap-2">
                <Store className="mt-0.5 size-4 shrink-0 text-muted-foreground" />

                <div>
                    <p className="text-sm font-medium">
                        Vendor unavailable
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                        Account not found
                    </p>
                </div>
            </div>
        );
    }

    const displayName = vendor.businessName?.trim() || vendor.name;

    return (
        <div className="min-w-0 space-y-1">
            <p className="wrap-break-word text-sm font-medium">
                {displayName}
            </p>

            {displayName !== vendor.name && (
                <p className="wrap-break-word text-xs text-muted-foreground">
                    {vendor.name}
                </p>
            )}

            <p className="wrap-break-word text-xs text-muted-foreground">
                {vendor.email}
            </p>

            {vendor.isBlocked && (
                <span className="inline-flex rounded-full bg-destructive/10 px-2 py-1 text-xs font-medium text-destructive">
                    Blocked account
                </span>
            )}

            {vendor.role !== "vendor" && (
                <span className="inline-flex rounded-full bg-warning/10 px-2 py-1 text-xs font-medium text-warning">
                    Invalid vendor role
                </span>
            )}
        </div>
    );
}