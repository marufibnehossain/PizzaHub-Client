import Link from "next/link";
import { ArrowUpRight, Store, Utensils, Pizza } from "lucide-react";
import HomeReveal from "./HomeReveal";

export default function HomeVendorCTA() {
    return (
        <section className="mx-auto max-w-7xl px-4 pb-12 md:px-6 md:pb-20 lg:px-8">
            <HomeReveal className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-10 text-primary-foreground md:px-12 md:py-14">
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-8 hidden rotate-12 opacity-10 md:block"><Pizza className="size-72" strokeWidth={0.8} /></div>
                <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-2xl">
                        <p className="font-accent text-2xl font-semibold">Calling all pizza makers!</p>
                        <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight md:text-5xl">Your pizza deserves a bigger table.</h2>
                        <p className="mt-4 max-w-lg text-sm leading-relaxed md:text-base">Join PizzaHub as a vendor, showcase your menu and connect with customers looking for their next favourite pizza.</p>
                        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm">
                            <span className="inline-flex items-center gap-2"><Store className="size-4" /> Start with our Free plan</span>
                            <span className="inline-flex items-center gap-2"><Utensils className="size-4" /> Manage your own menu</span>
                        </div>
                    </div>
                    <Link href="/sign-up" className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-background px-6 py-3 font-medium text-foreground transition-colors hover:bg-secondary lg:self-center">Become a vendor <ArrowUpRight className="size-5" /></Link>
                </div>
            </HomeReveal>
        </section>
    );
}