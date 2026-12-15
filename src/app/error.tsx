"use client";

import { useEffect } from "react";
import PageError from "../components/shared/PageError";
import type { RouteErrorProps } from "../types/error";

export default function ErrorPage({ error, reset, unstable_retry }: RouteErrorProps) {
    useEffect(() => {
        console.error("Page rendering failed:", error);
    }, [error]);

    return <PageError onRetry={unstable_retry ?? reset} reference={error.digest} />;
}