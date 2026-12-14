import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pizza, MapPin, Sparkles } from "lucide-react";
import HomeReveal from "./HomeReveal";

export default function HomeHero() {
    return (
        <section className="mx-auto max-w-7xl px-4 pb-8 pt-4 md:px-6 md:pt-6 lg:px-8">
            <div className="grid overflow-hidden rounded-[2rem] bg-secondary lg:grid-cols-[1fr_0.9fr]">
                <div className="flex flex-col justify-center px-6 py-12 sm:px-10 md:py-16 lg:px-14 lg:py-20">
                    <HomeReveal>
                        <p className="font-accent text-2xl font-semibold text-primary md:text-3xl">Good food. Great moments.</p>
                        <h1 className="mt-4 max-w-xl font-heading text-5xl font-semibold leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">Life tastes better with <span className="text-primary">pizza.</span></h1>
                        <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">From timeless classics to bold new flavours, discover pizzas from local vendors and find your next favourite slice.</p>
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link href="/menu" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90">Explore menu <ArrowUpRight className="size-5" /></Link>
                            <Link href="#how-it-works" className="inline-flex min-h-12 items-center justify-center rounded-full border bg-background px-6 py-3 font-medium transition-colors hover:bg-muted">How it works</Link>
                        </div>
                        <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted-foreground">
                            <span className="inline-flex items-center gap-2"><Pizza className="size-4 text-primary" /> Diverse flavours</span>
                            <span className="inline-flex items-center gap-2"><MapPin className="size-4 text-primary" /> Local vendors</span>
                        </div>
                    </HomeReveal>
                </div>
                <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px] lg:min-h-[540px]">
                    <Image src="/images/home/hero-pizza.webp" alt="Freshly baked artisan pizza with cheese and delicious toppings" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" preload />
                    <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-card p-3 shadow-lg md:bottom-8 md:left-8 md:p-4">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Sparkles className="size-5" /></div>
                        <div><p className="text-sm font-semibold">Find your favourite slice</p><p className="mt-0.5 text-xs text-muted-foreground">Explore local pizza menus</p></div>
                    </div>
                </div>
            </div>
        </section>
    );
}