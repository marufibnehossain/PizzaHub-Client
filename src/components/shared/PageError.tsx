"use client";

import Link from "next/link";
import { AlertCircle, RefreshCw, House } from "lucide-react";
import { Button } from "../ui/button";

interface PageErrorProps {
    onRetry: () => void;
    title?: string;
    description?: string;
    reference?: string;
    homeHref?: string;
    homeLabel?: string;
}

export default function PageError({ onRetry, title = "Something went wrong.", description = "We could not load this page. Please try again.", reference, homeHref = "/", homeLabel = "Back to home" }: PageErrorProps) {
    return (
        <section role="alert" className="flex min-h-[60vh] items-center justify-center px-4 py-10 text-center">
            <div className="w-full max-w-xl rounded-[2rem] border bg-card p-8 md:p-12">
                <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-destructive/10 text-destructive"><AlertCircle className="size-10" strokeWidth={1.5} /></div>
                <p className="mt-6 font-accent text-2xl font-semibold text-primary">A little bump in the kitchen.</p>
                <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight">{title}</h1>
                <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">{description}</p>
                {reference && <p className="mt-3 text-xs text-muted-foreground">Error reference: {reference}</p>}
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Button type="button" onClick={onRetry} className="cursor-pointer rounded-full px-6"><RefreshCw className="size-4" /> Try again</Button>
                    <Link href={homeHref} className="inline-flex items-center justify-center gap-2 rounded-full border bg-background px-5 py-2 text-sm font-medium transition-colors hover:bg-muted"><House className="size-4" /> {homeLabel}</Link>
                </div>
            </div>
        </section>
    );
}