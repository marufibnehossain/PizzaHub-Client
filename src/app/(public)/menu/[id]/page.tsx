import type { Metadata } from "next";

import Link from "next/link";

import {
    House,
    ChevronRight,
    ArrowLeft,
} from "lucide-react";

import PublicProductDetailsLoader from "../../../../components/public/menu/PublicProductDetailsLoader";

export const metadata: Metadata = {
    title: "Product Details | PizzaHub",
    description:
        "Explore product information from local vendors on PizzaHub.",
};

interface ProductDetailsPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
    const { id } = await params;

    return (
        <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 md:px-6 md:py-12 lg:px-8">
            <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-sm"
            >
                <Link
                    href="/"
                    className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                >
                    <House className="size-4" />
                    Home
                </Link>

                <ChevronRight className="size-4 text-muted-foreground" />

                <Link
                    href="/menu"
                    className="text-muted-foreground transition-colors hover:text-primary"
                >
                    Menu
                </Link>

                <ChevronRight className="size-4 text-muted-foreground" />

                <span
                    aria-current="page"
                    className="font-medium"
                >
                    Product details
                </span>
            </nav>

            <Link
                href="/menu"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
                <ArrowLeft className="size-4" />
                Back to menu
            </Link>

            <PublicProductDetailsLoader
                key={id}
                id={id}
            />
        </div>
    );
}