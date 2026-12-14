import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, House, Pizza } from "lucide-react";
import PublicMenuBrowser from "../../../components/public/menu/PublicMenuBrowser";
import { MENU_CATEGORIES } from "../../../types/menu";

export const metadata: Metadata = {
    title: "Explore Menu | PizzaHub",
    description: "Discover delicious pizzas, sides and more from local vendors on PizzaHub.",
};

interface MenuPageProps {
    searchParams: Promise<{ category?: string | string[] }>;
}

export default async function MenuPage({ searchParams }: MenuPageProps) {
    const params = await searchParams;
    const initialCategory = MENU_CATEGORIES.find((category) => category === params.category);

    return (
        <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 md:space-y-12 md:px-6 md:py-10 lg:px-8">
            <section className="relative isolate overflow-hidden rounded-3xl bg-secondary px-6 py-10 md:px-12 md:py-14">
                <Pizza
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-16 -right-10 -z-10 size-64 -rotate-12 stroke-[0.75] text-primary/10 md:size-80"
                />
                <div className="max-w-2xl">
                    <p className="font-accent text-2xl font-bold text-primary md:text-3xl">
                        Something for every craving
                    </p>

                    <h1 className="mt-3 font-heading text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                        Explore our delicious menu.
                    </h1>

                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
                        Discover freshly made pizzas,
                        delicious sides and more from
                        local food businesses. Find
                        something you love, all in
                        one place.
                    </p>

                    <nav
                        aria-label="Breadcrumb"
                        className="mt-6 flex items-center gap-2 text-sm"
                    >
                        <Link
                            href="/"
                            className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                        >
                            <House className="size-4" />
                            Home
                        </Link>

                        <ChevronRight className="size-4 text-muted-foreground" />

                        <span
                            aria-current="page"
                            className="font-medium"
                        >
                            Menu
                        </span>
                    </nav>
                </div>
            </section>
            <PublicMenuBrowser key={initialCategory ?? "all"} initialCategory={initialCategory} />
        </div>
    );
}