"use client";

import { useEffect } from "react";
import PageError from "../../components/shared/PageError";
import type { RouteErrorProps } from "../../types/error";

export default function DashboardErrorPage({ error, reset, unstable_retry }: RouteErrorProps) {
    useEffect(() => {
        console.error("Dashboard rendering failed:", error);
    }, [error]);

    return <PageError onRetry={unstable_retry ?? reset} reference={error.digest} title="Unable to load this dashboard page." description="Your dashboard information could not be displayed. Please try again." homeHref="/dashboard" homeLabel="Dashboard overview" />;
}