import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "../../../../../lib/require-auth";
import AdminMenuReviewLoader from "../../../../../components/dashboard/admin/AdminMenuReviewLoader";

interface AdminMenuReviewPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function AdminMenuReviewPage({ params }: AdminMenuReviewPageProps) {
    await requireRole("admin");

    const { id } = await params;

    return (
        <div className="min-w-0 space-y-6">

            <Link
                href="/dashboard/admin/menu"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
                <ArrowLeft className="size-4" />
                Back to Manage Menu
            </Link>

            <div>

                <p className="font-accent text-2xl font-bold text-primary">
                    Marketplace review
                </p>

                <h1 className="mt-1 font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                    Review Menu Item
                </h1>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Inspect product information,
                    vendor details and approval status.
                </p>

            </div>

            <AdminMenuReviewLoader
                key={id}
                id={id}
            />

        </div>
    );
}