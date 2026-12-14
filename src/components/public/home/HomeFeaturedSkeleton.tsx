import { Skeleton } from "../../ui/skeleton";

export default function HomeFeaturedSkeleton() {
    return (
        <section role="status" aria-label="Loading featured menu items" className="bg-muted py-12 md:py-20">
            <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
                <Skeleton className="h-7 w-40 rounded-lg" />
                <Skeleton className="mt-3 h-10 w-full max-w-md rounded-lg" />
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }, (_, index) => (
                        <div key={index} className="space-y-3 rounded-2xl border bg-card p-3">
                            <Skeleton className="aspect-[4/3] w-full rounded-xl" />
                            <Skeleton className="h-5 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                            <Skeleton className="h-6 w-20" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}