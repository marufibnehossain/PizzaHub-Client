import { Store, ShieldCheck, Search, ClipboardList } from "lucide-react";
import HomeReveal from "./HomeReveal";
import HomeSectionHeading from "./HomeSectionHeading";

const benefits = [
    { title: "Discover local vendors", description: "Explore different pizza businesses and their menus through one marketplace.", icon: Store, className: "bg-primary/10 text-primary" },
    { title: "Reviewed menu listings", description: "Menu listings go through an approval process before appearing publicly.", icon: ShieldCheck, className: "bg-success/10 text-success" },
    { title: "Find what you crave", description: "Search by pizza name, explore categories, compare prices and filter by location.", icon: Search, className: "bg-info/10 text-info" },
    { title: "Stay updated", description: "Follow your order status directly from your personal dashboard.", icon: ClipboardList, className: "bg-premium/10 text-premium" },
];

export default function HomeBenefits() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20 lg:px-8">
            <HomeReveal>
                <HomeSectionHeading eyebrow="More than just pizza" title="Why PizzaHub?" description="A simpler way to discover local pizza menus and manage your orders." centered />
            </HomeReveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {benefits.map(({ title, description, icon: Icon, className }) => (
                    <HomeReveal key={title} className="h-full">
                        <article className="h-full rounded-3xl border bg-card p-6 transition-colors hover:border-primary/30">
                            <div className={`flex size-14 items-center justify-center rounded-2xl ${className}`}><Icon className="size-7" /></div>
                            <h3 className="mt-6 font-heading text-xl font-semibold">{title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                        </article>
                    </HomeReveal>
                ))}
            </div>
        </section>
    );
}