import { Skeleton } from "../../../../components/ui/skeleton";

export default function ProductDetailsLoading() {
    return (
        <main role="status" aria-label="Loading product details" className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12 lg:px-8">
            <Skeleton className="mb-6 h-5 w-40" />
            <div className="grid gap-8 lg:grid-cols-2">
                <div className="space-y-4">
                    <Skeleton className="aspect-square w-full rounded-3xl" />
                    <div className="flex gap-3">
                        {Array.from({ length: 3 }, (_, index) => <Skeleton key={index} className="size-20 rounded-xl" />)}
                    </div>
                </div>
                <div className="space-y-5">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-12 w-full max-w-sm" />
                    <Skeleton className="h-9 w-28" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="h-4 w-3/5" />
                    <Skeleton className="h-24 w-full rounded-2xl" />
                    <Skeleton className="h-12 w-full rounded-full sm:w-48" />
                </div>
            </div>
        </main>
    );
}