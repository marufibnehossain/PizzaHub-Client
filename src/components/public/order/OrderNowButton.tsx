"use client";

import Link from "next/link";
import { ShoppingBag, LogIn, ShieldAlert, LoaderCircle } from "lucide-react";

import { Button } from "../../ui/button";
import CustomerOrderDialog from "./CustomerOrderDialog";
import { authClient } from "../../../lib/auth-client";
import type { PublicMenuItem } from "../../../types/menu";
import type { OrderFormCustomer } from "../../../types/order";

interface OrderNowButtonProps {
    item: PublicMenuItem;
}

export default function OrderNowButton({ item }: OrderNowButtonProps) {
    const { data: session, isPending, error } = authClient.useSession();

    if (isPending) {
        return (
            <Button type="button" disabled className="h-12 w-full rounded-full text-base font-semibold">
                <LoaderCircle className="size-5 animate-spin" />
                Checking account...
            </Button>
        );
    }

    if (error) {
        return (
            <div role="alert" className="space-y-3">
                <Button type="button" disabled className="h-12 w-full rounded-full">
                    <ShieldAlert className="size-5" />
                    Ordering unavailable
                </Button>
                <p className="text-center text-xs text-muted-foreground">Unable to verify your account. Please refresh the page.</p>
            </div>
        );
    }

    if (!session?.user) {
        return (
            <div className="space-y-3">
                <Link href="/sign-in" className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                    <LogIn className="size-5" />
                    Sign in to order
                </Link>
                <p className="text-center text-xs text-muted-foreground">Sign in with a customer account to place an order.</p>
            </div>
        );
    }

    if (session.user.role !== "customer" || session.user.isBlocked === true) {
        return (
            <div className="space-y-3">
                <Button type="button" disabled className="h-12 w-full rounded-full text-base font-semibold">
                    <ShoppingBag className="size-5" />
                    Ordering unavailable
                </Button>
                <p className="text-center text-xs text-muted-foreground">
                    {session.user.isBlocked === true ? "Your account is currently restricted from placing orders." : "Only customer accounts can place orders."}
                </p>
            </div>
        );
    }

    const customer: OrderFormCustomer = {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
    };

    return <CustomerOrderDialog key={`${customer.id}-${item._id}`} item={item} customer={customer} />;
}