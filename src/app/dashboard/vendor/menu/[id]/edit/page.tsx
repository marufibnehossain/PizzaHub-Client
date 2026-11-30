import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireRole } from "../../../../../../lib/require-auth";
import EditMenuItemLoader from "../../../../../../components/dashboard/vendor/EditMenuItemLoader";

interface EditMenuItemPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditMenuItemPage({ params }: EditMenuItemPageProps) {
    await requireRole("vendor");

    const { id } = await params;

    return (
        <div className="space-y-6">
            <Link href="/dashboard/vendor/menu" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                <ArrowLeft className="size-4" />
                Back to My Menu
            </Link>

            <div>
                <p className="font-accent text-2xl font-bold text-primary">
                    Refine your creation
                </p>
                <h1 className="mt-1 font-heading text-3xl font-semibold tracking-tight md:text-4xl">
                    Edit Menu Item
                </h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Update your product information and
                    submit it for review.
                </p>
            </div>

            <EditMenuItemLoader key={id} id={id} />
        </div>
    );
}