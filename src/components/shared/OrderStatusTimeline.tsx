import { CheckCircle2, Clock, Circle, XCircle, Ban } from "lucide-react";
import { formatDate } from "../../lib/format";
import type { Order, OrderTimelineStep } from "../../types/order";

interface OrderStatusTimelineProps {
    order: Order;
}

export default function OrderStatusTimeline({ order }: OrderStatusTimelineProps) {
    const isPending = order.status === "pending";

    const decision = {
        pending: {
            title: "Order decision",
            description: "Waiting for a final decision.",
        },
        accepted: {
            title: "Order accepted",
            description: "The vendor has accepted this order.",
        },
        rejected: {
            title: "Order rejected",
            description: "The vendor has rejected this order.",
        },
        cancelled: {
            title: "Order cancelled",
            description: "The customer has cancelled this order.",
        },
    }[order.status];

    const steps: OrderTimelineStep[] = [
        {
            title: "Order placed",
            description: "The order was successfully submitted.",
            date: order.createdAt,
            state: "completed",
        },
        {
            title: "Awaiting confirmation",
            description: isPending ? "Waiting for the vendor to review this order." : "The initial pending stage has ended.",
            state: isPending ? "current" : "completed",
        },
        {
            title: decision.title,
            description: decision.description,
            date: isPending ? undefined : order.updatedAt,
            state: isPending ? "upcoming" : "current",
        },
    ];

    return (
        <section className="space-y-5 rounded-2xl border p-4 md:p-5">
            <h3 className="font-heading text-lg font-semibold">Order progress</h3>
            <ol>
                {steps.map((step, index) => {
                    const isDecision = index === steps.length - 1;
                    const isRejected = isDecision && order.status === "rejected";
                    const isCancelled = isDecision && order.status === "cancelled";
                    const isAccepted = isDecision && order.status === "accepted";
                    const Icon = isRejected ? XCircle : isCancelled ? Ban : isAccepted || step.state === "completed" ? CheckCircle2 : step.state === "current" ? Clock : Circle;

                    const iconStyle = isRejected
                        ? "bg-destructive/10 text-destructive"
                        : isCancelled || step.state === "upcoming"
                            ? "bg-muted text-muted-foreground"
                            : isAccepted || step.state === "completed"
                                ? "bg-success/10 text-success"
                                : "bg-warning/10 text-warning";

                    return (
                        <li key={step.title} aria-current={step.state === "current" ? "step" : undefined} className={`relative flex gap-3 ${!isDecision ? "pb-6" : ""}`}>
                            {!isDecision && <div aria-hidden="true" className="absolute left-[17px] top-9 bottom-0 w-0.5 bg-border" />}
                            <div className={`relative flex size-9 shrink-0 items-center justify-center rounded-full ${iconStyle}`}>
                                <Icon className="size-5" aria-hidden="true" />
                            </div>
                            <div className="min-w-0 flex-1 pt-0.5">
                                <p className={`text-sm font-semibold ${step.state === "upcoming" ? "text-muted-foreground" : ""}`}>{step.title}</p>
                                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{step.description}</p>
                                {step.date && <p className="mt-2 text-xs font-medium text-muted-foreground">{formatDate(step.date)}</p>}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}