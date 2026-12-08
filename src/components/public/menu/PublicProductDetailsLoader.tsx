"use client";

import {
    useEffect,
    useState,
} from "react";

import Link from "next/link";

import {
    AlertCircle,
    RefreshCw,
    ArrowLeft,
} from "lucide-react";

import { Button } from "../../ui/button";
import { Skeleton } from "../../ui/skeleton";
import ProductImageGallery from "../../shared/ProductImageGallery";
import PublicProductDetails from "./PublicProductDetails";
import {
    getPublicMenuItem,
} from "../../../lib/api/public-menu";
import type {
    PublicMenuItem,
} from "../../../types/menu";

interface PublicProductDetailsLoaderProps {
    id: string;
}

export default function PublicProductDetailsLoader({ id }: PublicProductDetailsLoaderProps) {
    const [item, setItem] = useState<PublicMenuItem | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [refreshCount, setRefreshCount] = useState<number>(0);

    useEffect(() => {
        let ignore = false;

        const fetchProduct = async (): Promise<void> => {
                try {
                    const product =
                        await getPublicMenuItem(id);

                    if (!ignore) {
                        setItem(product);
                    }

                } catch (error: unknown) {
                    if (!ignore) {
                        setItem(null);

                        setErrorMessage(
                            error instanceof Error
                                ? error.message
                                : "Failed to retrieve menu item."
                        );
                    }

                } finally {
                    if (!ignore) {
                        setIsLoading(false);
                    }
                }
            };

        void fetchProduct();

        return () => {
            ignore = true;
        };

    }, [id, refreshCount]);

    const handleRetry = (): void => {
        if (isLoading) {
            return;
        }

        setIsLoading(true);
        setErrorMessage("");

        setRefreshCount(
            (previousCount) => previousCount + 1
        );
    };

    if (isLoading) {
        return (
            <div
                role="status"
                aria-label="Loading product details"
                className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12"
            >
                <div className="space-y-4 rounded-2xl border bg-card p-4 md:p-6">
                    <Skeleton className="h-6 w-40" />
                    <Skeleton className="aspect-4/3 w-full rounded-xl" />
                    <div className="flex gap-3">
                        <Skeleton className="size-16 rounded-xl" />
                        <Skeleton className="size-16 rounded-xl" />
                        <Skeleton className="size-16 rounded-xl" />
                    </div>
                </div>

                <div className="space-y-6">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-12 w-4/5" />
                    <Skeleton className="h-10 w-32" />
                    <div className="space-y-3 border-t pt-6">
                        <Skeleton className="h-6 w-40" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>

                    <Skeleton className="h-36 w-full rounded-2xl" />
                    <Skeleton className="h-12 w-full rounded-full" />
                </div>
            </div>
        );
    }

    if (errorMessage || !item) {
        return (
            <section
                role="alert"
                className="flex min-h-96 flex-col items-center justify-center rounded-3xl border bg-secondary p-8 text-center"
            >
                <div className="flex size-20 items-center justify-center rounded-full bg-destructive/10">
                    <AlertCircle className="size-10 text-destructive" />
                </div>

                <h1 className="mt-6 font-heading text-2xl font-semibold md:text-3xl">
                    Unable to load this product
                </h1>

                <p className="mt-3 max-w-md wrap-break-word text-sm leading-relaxed text-muted-foreground">
                    {errorMessage ||
                        "This product is currently unavailable."}
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Link
                        href="/menu"
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-full border bg-background px-5 text-sm font-medium transition-colors hover:bg-muted"
                    >
                        <ArrowLeft className="size-4" />
                        Back to menu
                    </Link>

                    <Button
                        type="button"
                        onClick={handleRetry}
                        className="h-11 cursor-pointer rounded-full px-5"
                    >
                        <RefreshCw className="size-4" />
                        Try again
                    </Button>
                </div>
            </section>
        );
    }

    return (
        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <ProductImageGallery
                key={item._id}
                images={item.images}
                itemName={item.itemName}
            />
            <PublicProductDetails item={item} />
        </div>
    );
}