import Link from "next/link";
import { Plus } from "lucide-react";
import { requireRole } from "../../../../lib/require-auth";
import VendorMenuList from "../../../../components/dashboard/vendor/VendorMenuList";

export default async function MyMenuPage() {
    await requireRole("vendor");
    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="font-accent text-2xl font-bold text-primary">Manage your creations</p>
                    <h1 className="mt-1 font-heading text-3xl font-semibold tracking-tight md:text-4xl">My Menu</h1>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Manage and monitor all your menu items in one place.</p>
                </div>

                <Link href="/dashboard/vendor/add-item" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                    <Plus className="size-4" />
                    Add Menu Item
                </Link>
            </div>
            <VendorMenuList />
        </div>
    );
}