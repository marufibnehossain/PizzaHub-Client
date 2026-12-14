import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";

interface DashboardQuickLinkProps {
    title: string;
    description: string;
    href: string;
    icon: LucideIcon;
}

export default function DashboardQuickLink({ title, description, href, icon: Icon }: DashboardQuickLinkProps) {
    return (
        <Link href={href} className="group flex items-center gap-3 rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-muted">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></div>
            <div className="min-w-0 flex-1">
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{description}</p>
            </div>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
        </Link>
    );
}