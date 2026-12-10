import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "../../ui/button";
import OrderDetailsDialog from "../../shared/OrderDetailsDialog";
import type { Order, OrderReviewAction } from "../../../types/order";

interface VendorOrderActionsProps {
    order: Order;
    disabled: boolean;
    onReview: (order: Order, action: OrderReviewAction) => void;
}

export default function VendorOrderActions({ order, disabled, onReview }: VendorOrderActionsProps) {
    return (
        <div className="flex flex-wrap items-center justify-end gap-2">
            <OrderDetailsDialog order={order} />
            {order.status === "pending" && (
                <>
                    <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => onReview(order, "reject")} className="cursor-pointer rounded-full border-destructive/20 text-destructive hover:bg-destructive/10 hover:text-destructive">
                        <XCircle className="size-4" />
                        Reject
                    </Button>
                    <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => onReview(order, "accept")} className="cursor-pointer rounded-full border-success/20 text-success hover:bg-success/10 hover:text-success">
                        <CheckCircle2 className="size-4" />
                        Accept
                    </Button>
                </>
            )}
        </div>
    );
}