import { CircleCheck } from "lucide-react";

export default function TransactionStatusBadge() {
    return (
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">
            <CircleCheck className="size-3.5" />
            Paid
        </span>
    );
}