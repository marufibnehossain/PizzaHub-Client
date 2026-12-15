"use client";

import { useEffect } from "react";
import PageError from "../../components/shared/PageError";
import type { RouteErrorProps } from "../../types/error";

export default function PublicErrorPage({ error, reset, unstable_retry }: RouteErrorProps) {
    useEffect(() => {
        console.error("Public page rendering failed:", error);
    }, [error]);

    return <PageError onRetry={unstable_retry ?? reset} reference={error.digest} description="We could not load this part of PizzaHub. Please try again or return to the homepage." />;
}