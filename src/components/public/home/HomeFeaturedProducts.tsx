import Link from "next/link";
import { ArrowUpRight, Pizza, AlertCircle } from "lucide-react";
import PublicMenuCard from "../menu/PublicMenuCard";
import HomeReveal from "./HomeReveal";
import HomeSectionHeading from "./HomeSectionHeading";
import { getFeaturedMenuItems } from "../../../lib/api/public-menu";
import type { PublicMenuItem } from "../../../types/menu";

export default async function HomeFeaturedProducts() {
    let items: PublicMenuItem[] = [];
    let errorMessage = "";
    try {
        items = await getFeaturedMenuItems();
    } catch {
        errorMessage = "Featured products are temporarily unavailable.";
    }
    return (
        <section className="bg-muted py-12 md:py-20">
            <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
                <HomeReveal className="flex flex-wrap items-end justify-between gap-4">
                    <HomeSectionHeading eyebrow="Fresh from our vendors" title="Your next favourite slice." description="Explore featured menu items, including selections from our Premium vendors." />
                    <Link href="/menu" className="inline-flex items-center gap-2 rounded-full border bg-background px-5 py-3 text-sm font-medium transition-colors hover:bg-secondary">View full menu <ArrowUpRight className="size-4" /></Link>
                </HomeReveal>
                {errorMessage ? (
                    <div role="alert" className="mt-8 flex min-h-56 flex-col items-center justify-center rounded-3xl border bg-card p-6 text-center">
                        <AlertCircle className="size-10 text-muted-foreground" />
                        <p className="mt-4 font-medium">{errorMessage}</p>
                        <Link href="/menu" className="mt-3 text-sm font-medium text-primary hover:underline">Browse the menu</Link>
                    </div>
                ) : items.length === 0 ? (
                    <div className="mt-8 flex min-h-56 flex-col items-center justify-center rounded-3xl border bg-card p-6 text-center">
                        <Pizza className="size-12 text-muted-foreground" />
                        <h3 className="mt-4 font-heading text-xl font-semibold">Something delicious is coming.</h3>
                        <p className="mt-2 text-sm text-muted-foreground">Newly approved menu items will appear here.</p>
                    </div>
                ) : (
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {items.map((item) => <PublicMenuCard key={item._id} item={item} />)}
                    </div>
                )}
            </div>
        </section>
    );
}