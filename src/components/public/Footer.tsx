import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Logo from "../shared/Logo";
import { PUBLIC_NAVIGATION } from "../../constants/navigation";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t bg-secondary">
            <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
                <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-16">
                    <div className="space-y-5 lg:col-span-2">
                        <Logo />

                        <p className="font-accent text-2xl font-bold text-primary">
                            Good food. Great connections.
                        </p>

                        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                            PizzaHub brings pizza lovers
                            and local food businesses together.
                            Discover delicious pizzas, explore
                            local vendors and find your next
                            favorite meal.
                        </p>
                    </div>

                    <div>
                        <h2 className="font-heading text-lg font-semibold">
                            Explore
                        </h2>

                        <nav
                            aria-label="Footer navigation"
                            className="mt-5 flex flex-col items-start gap-3"
                        >
                            {PUBLIC_NAVIGATION.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <div>
                        <h2 className="font-heading text-lg font-semibold">
                            Your account
                        </h2>

                        <nav
                            aria-label="Account navigation"
                            className="mt-5 flex flex-col items-start gap-3"
                        >
                            <Link
                                href="/sign-in"
                                className="text-sm text-muted-foreground transition-colors hover:text-primary"
                            >
                                Sign in
                            </Link>

                            <Link
                                href="/sign-up"
                                className="text-sm text-muted-foreground transition-colors hover:text-primary"
                            >
                                Create account
                            </Link>

                            <Link
                                href="/dashboard"
                                className="text-sm text-muted-foreground transition-colors hover:text-primary"
                            >
                                Dashboard
                            </Link>
                        </nav>

                        <Link
                            href="/sign-up"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                            Become a vendor
                            <ArrowUpRight className="size-4" />
                        </Link>
                    </div>
                </div>

                <div className="flex flex-col gap-3 border-t py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">

                    <p className="max-sm:text-center">
                        © {currentYear} PizzaHub.
                        All rights reserved.
                    </p>

                    <p className="max-sm:text-center">
                        Connecting local flavors
                        with food lovers.
                    </p>

                </div>

            </div>

        </footer>
    );
}