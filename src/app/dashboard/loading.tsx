import { Skeleton } from "../../components/ui/skeleton";

export default function DashboardLoading() {
    return (
        <div role="status" aria-label="Loading dashboard" className="space-y-6">
            <div className="space-y-3">
                <Skeleton className="h-9 w-full max-w-sm" />
                <Skeleton className="h-4 w-full max-w-md" />
            </div>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                {Array.from({ length: 4 }, (_, index) => <Skeleton key={index} className="h-28 rounded-2xl" />)}
            </div>
            <div className="grid gap-5 xl:grid-cols-2">
                <Skeleton className="h-80 rounded-2xl" />
                <Skeleton className="h-80 rounded-2xl" />
            </div>
        </div>
    );
}