import Link from "next/link";
import { Search, ShoppingBag, ClipboardCheck, ArrowUpRight } from "lucide-react";
import HomeReveal from "./HomeReveal";
import HomeSectionHeading from "./HomeSectionHeading";

const steps = [
    { number: "01", title: "Find your favourite", description: "Browse local menus and choose the pizza that matches your cravings.", icon: Search },
    { number: "02", title: "Place your order", description: "Sign in as a Customer, choose your delivery date and provide your delivery information.", icon: ShoppingBag },
    { number: "03", title: "Follow your order", description: "Your vendor reviews the request. Check your dashboard to see whether it has been accepted.", icon: ClipboardCheck },
];

export default function HomeHowItWorks() {
    return (
        <section id="how-it-works" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-12 md:px-6 md:pb-20 lg:px-8">
            <div className="rounded-[2rem] bg-secondary px-6 py-10 md:px-10 md:py-14 lg:p-14">
                <HomeReveal>
                    <HomeSectionHeading eyebrow="Easy as pie" title="Three steps to your next slice." description="Discover, order and stay informed, all in one place." centered />
                </HomeReveal>
                <div className="mt-10 grid gap-4 md:grid-cols-3">
                    {steps.map(({ number, title, description, icon: Icon }) => (
                        <HomeReveal key={number} className="h-full">
                            <article className="relative h-full rounded-3xl bg-card p-6">
                                <span className="absolute right-5 top-4 font-heading text-4xl font-semibold text-primary/20">{number}</span>
                                <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Icon className="size-7" /></div>
                                <h3 className="mt-6 font-heading text-xl font-semibold">{title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                            </article>
                        </HomeReveal>
                    ))}
                </div>
                <div className="mt-8 flex justify-center">
                    <Link href="/menu" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90">Find your pizza <ArrowUpRight className="size-5" /></Link>
                </div>
            </div>
        </section>
    );
}