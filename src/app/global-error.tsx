"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import type { RouteErrorProps } from "../types/error";
import "./globals.css";

export default function GlobalError({ error, reset, unstable_retry }: RouteErrorProps) {
    useEffect(() => {
        console.error("Global application error:", error);
    }, [error]);

    return (
        <html lang="en">
            <body>
                <main className="flex min-h-dvh items-center justify-center bg-background px-4 text-foreground">
                    <div role="alert" className="w-full max-w-lg rounded-3xl border bg-card p-8 text-center">
                        <AlertCircle className="mx-auto size-12 text-destructive" />
                        <p className="mt-5 text-xl font-semibold text-primary">PizzaHub</p>
                        <h1 className="mt-3 text-3xl font-semibold">Something went wrong.</h1>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">We encountered an unexpected application error. Please try again.</p>
                        {error.digest && <p className="mt-3 text-xs text-muted-foreground">Error reference: {error.digest}</p>}
                        <button type="button" onClick={unstable_retry ?? reset} className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90"><RefreshCw className="size-4" /> Try again</button>
                    </div>
                </main>
            </body>
        </html>
    );
}