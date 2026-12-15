import { Pizza } from "lucide-react";

interface PageLoadingProps {
    message?: string;
}

export default function PageLoading({ message = "Preparing your next slice..." }: PageLoadingProps) {
    return (
        <div role="status" aria-live="polite" aria-label={message} className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
            <div className="flex size-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Pizza className="size-10 motion-safe:animate-pulse" strokeWidth={1.5} />
            </div>
            <p className="mt-5 font-heading text-xl font-semibold">PizzaHub</p>
            <p className="mt-2 text-sm text-muted-foreground">{message}</p>
            <div aria-hidden="true" className="mt-5 h-6 w-6 rounded-full border-2 border-primary/20 border-t-primary motion-safe:animate-spin" />
        </div>
    );
}