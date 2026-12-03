"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PUBLIC_NAVIGATION } from "../../constants/navigation";

interface PublicNavLinksProps {
    mobile?: boolean;
    onNavigate?: () => void;
}

export default function PublicNavLinks({mobile = false, onNavigate }: PublicNavLinksProps) {
    const pathname = usePathname();

    return (
        <nav
            aria-label="Main navigation"
            className={
                mobile
                    ? "flex flex-col gap-2"
                    : "flex items-center gap-8"
            }
        >
            {PUBLIC_NAVIGATION.map((item) => {
                const isActive =
                    pathname === item.href ||
                    (
                        item.href !== "/" &&
                        pathname.startsWith(
                            `${item.href}/`
                        )
                    );

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={
                            isActive
                                ? "page"
                                : undefined
                        }
                        className={`font-medium transition-colors ${
                            mobile
                                ? "rounded-xl px-4 py-3 text-base"
                                : "py-2 text-sm"
                        } ${
                            isActive
                                ? mobile
                                    ? "bg-primary/10 text-foreground"
                                    : "text-primary"
                                : "text-muted-foreground hover:text-foreground"
                        }`}
                    >
                        {item.label}
                    </Link>
                );
            })}
        </nav>
    );
}