import { Crown } from "lucide-react";

export default function PremiumBadge() {
    return (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-premium/10 px-2.5 py-1 text-xs font-semibold text-premium">
            <Crown className="size-3.5" />
            Premium
        </span>
    );
}