import Link from "next/link";
import { ArrowUpRight, Pizza } from "lucide-react";

export default function HomePage() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12 lg:px-8">
            <div className="grid items-center gap-8 rounded-3xl bg-secondary px-6 py-12 md:p-12 lg:grid-cols-2 lg:p-16">
                <div>
                    <p className="font-accent text-2xl font-bold text-primary md:text-3xl">
                        Freshly made. Locally loved.
                    </p>

                    <h1 className="mt-4 font-heading text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                        Your next slice of happiness.
                    </h1>

                    <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                        Discover delicious pizzas and more
                        from local food businesses, all in
                        one marketplace.
                    </p>

                    <Link
                        href="/menu"
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                        Explore menu

                        <ArrowUpRight className="size-5" />
                    </Link>
                </div>

                <div className="flex min-h-56 items-center justify-center rounded-3xl bg-primary/10 md:min-h-72">
                    <Pizza
                        aria-hidden="true"
                        className="size-36 stroke-[1.25] text-primary md:size-48"
                    />
                </div>
            </div>
        </section>
    );
}