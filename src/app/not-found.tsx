import Link from "next/link";
import { House, Pizza, ArrowUpRight } from "lucide-react";
import Logo from "../components/shared/Logo";

export default function NotFound() {
    return (
        <main className="flex min-h-dvh flex-col items-center justify-center bg-background px-4 py-12">
            <Logo />
            <div className="mt-10 w-full max-w-2xl rounded-[2rem] bg-secondary px-6 py-12 text-center md:px-12 md:py-16">
                <div aria-hidden="true" className="flex items-center justify-center gap-2 font-heading text-7xl font-semibold leading-none text-primary sm:text-9xl">
                    <span>4</span>
                    <Pizza className="size-20 -rotate-12 sm:size-28" strokeWidth={1.5} />
                    <span>4</span>
                </div>
                <p className="mt-6 font-accent text-2xl font-semibold text-primary md:text-3xl">Oops! A missing slice.</p>
                <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight md:text-4xl">This page is off the menu.</h1>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">The page you are looking for may have been moved, removed or never existed.</p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link href="/" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"><House className="size-4" /> Back to home</Link>
                    <Link href="/menu" className="inline-flex items-center justify-center gap-2 rounded-full border bg-card px-6 py-3 font-medium transition-colors hover:bg-muted">Explore menu <ArrowUpRight className="size-4" /></Link>
                </div>
            </div>
            <p className="mt-8 text-sm text-muted-foreground">PizzaHub · Every slice has a story.</p>
        </main>
    );
}