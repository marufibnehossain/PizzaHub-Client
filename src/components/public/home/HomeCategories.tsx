import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOME_CATEGORIES } from "../../../constants/home";
import HomeReveal from "./HomeReveal";
import HomeSectionHeading from "./HomeSectionHeading";

export default function HomeCategories() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-20 lg:px-8">
            <HomeReveal>
                <HomeSectionHeading eyebrow="A little bit of everything" title="Find your flavour." description="Whatever you are craving, there's a category waiting to be explored." />
            </HomeReveal>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-11">
                {HOME_CATEGORIES.map((item) => (
                    <HomeReveal key={item.category} className={item.wide ? "lg:col-span-5 col-span-1" : "lg:col-span-3 col-span-1"}>
                        <Link href={`/menu?category=${encodeURIComponent(item.category)}`} className={`group relative flex min-h-72 flex-col overflow-hidden rounded-3xl ${item.className}`}>
                            <div className="flex items-start justify-between gap-3 p-5 md:p-6">
                                <div>
                                    <h3 className="font-heading text-xl font-semibold md:text-2xl">{item.title}</h3>
                                    <p className="mt-1 max-w-70 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                                </div>
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-background transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><ArrowUpRight className="size-4" /></span>
                            </div>
                            <div className="relative mt-auto h-60 overflow-hidden rounded-t-3xl md:h-72">
                                <Image src={item.image} alt={item.category} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 50vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                            </div>
                        </Link>
                    </HomeReveal>
                ))}
            </div>
        </section>
    );
}