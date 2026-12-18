"use client";

import { useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowUpRight,
    Menu,
    LayoutDashboard,
    LogOut,
    LoaderCircle,
} from "lucide-react";
import { toast } from "sonner";
import Logo from "../shared/Logo";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetDescription,
    SheetTrigger,
} from "../ui/sheet";
import PublicNavLinks from "./PublicNavLinks";
import NavbarAccountMenu from "./NavbarAccountMenu";
import { authClient } from "../../lib/auth-client";
import type { NavbarUser } from "../../types/navigation";
import ThemeToggle from "../shared/ThemeToggle";

export default function Navbar() {
    const router = useRouter();

    const {data: session, isPending, error: sessionError} = authClient.useSession();
    const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
    const [isSigningOut, setIsSigningOut] = useState<boolean>(false);

    const user: NavbarUser | null =
        session?.user
            ? {
                id: session.user.id,
                name: session.user.name,
                email: session.user.email,
                image: session.user.image ?? null,
            }
            : null;

    const handleSignOut = async (): Promise<void> => {
            if (isSigningOut) {
                return;
            }

            setIsSigningOut(true);

            try {
                const { error } =
                    await authClient.signOut();

                if (error) {
                    throw new Error(
                        error.message ||
                        "Failed to sign out."
                    );
                }

                setMobileMenuOpen(false);

                toast.success(
                    "Signed out successfully."
                );

                router.replace("/");
                router.refresh();

            } catch (error: unknown) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Failed to sign out."
                );

            } finally {
                setIsSigningOut(false);
            }
        };

    return (
        <header className="sticky top-0 z-40 border-b bg-background">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 md:px-6 lg:px-8">
                <Logo />

                <div className="hidden md:block">
                    <PublicNavLinks />
                </div>

                <div className="hidden items-center gap-3 md:flex">
                    <ThemeToggle />
                    {isPending ? (
                        <Skeleton className="h-11 w-36 rounded-full" />
                    ) : user ? (
                        <NavbarAccountMenu
                            user={user}
                            isSigningOut={isSigningOut}
                            onSignOut={handleSignOut}
                        />
                    ) : (
                        <>
                            <Link
                                href="/sign-in"
                                className="rounded-full px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                            >
                                Sign in
                            </Link>

                            <Link
                                href="/sign-up"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                            >
                                Get started
                                <ArrowUpRight className="size-4" />
                            </Link>
                        </>
                    )}
                </div>

                <div className="md:hidden flex items-center gap-2">
                    <ThemeToggle />
                    <Sheet
                        open={mobileMenuOpen}
                        onOpenChange={setMobileMenuOpen}
                    >
                        <SheetTrigger
                            render={
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="icon"
                                    aria-label="Open navigation menu"
                                    className="size-11 cursor-pointer rounded-full"
                                />
                            }
                        >
                            <Menu className="size-5" />
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="flex w-[85vw] max-w-sm flex-col"
                        >

                            <SheetHeader className="border-b p-5">
                                <SheetTitle className="font-heading text-xl">
                                    PizzaHub
                                </SheetTitle>

                                <SheetDescription>
                                    Explore our marketplace.
                                </SheetDescription>
                            </SheetHeader>

                            <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-5">
                                <PublicNavLinks
                                    mobile
                                    onNavigate={() =>
                                        setMobileMenuOpen(false)
                                    }
                                />

                                <div className="border-t pt-6">
                                    {isPending ? (
                                        <Skeleton className="h-12 w-full rounded-xl" />
                                    ) : user ? (
                                        <div className="space-y-4">
                                            <div className="min-w-0 rounded-xl bg-secondary p-4">
                                                <p className="wrap-break-word font-semibold">
                                                    {user.name}
                                                </p>
                                                <p className="mt-1 wrap-break-word text-xs text-muted-foreground">
                                                    {user.email}
                                                </p>
                                            </div>

                                            <Link
                                                href="/dashboard"
                                                onClick={() =>
                                                    setMobileMenuOpen(false)
                                                }
                                                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-muted"
                                            >
                                                <LayoutDashboard className="size-5" />
                                                Dashboard
                                            </Link>

                                            <Button
                                                type="button"
                                                variant="outline"
                                                disabled={isSigningOut}
                                                onClick={handleSignOut}
                                                className="h-11 w-full cursor-pointer rounded-full text-destructive hover:text-destructive"
                                            >
                                                {isSigningOut ? (
                                                    <LoaderCircle className="size-4 animate-spin" />
                                                ) : (
                                                    <LogOut className="size-4" />
                                                )}
                                                {isSigningOut
                                                    ? "Signing out..."
                                                    : "Sign out"}
                                            </Button>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            <Link
                                                href="/sign-in"
                                                onClick={() =>
                                                    setMobileMenuOpen(false)
                                                }
                                                className="flex h-12 items-center justify-center rounded-full border text-sm font-medium transition-colors hover:bg-muted"
                                            >
                                                Sign in
                                            </Link>

                                            <Link
                                                href="/sign-up"
                                                onClick={() =>
                                                    setMobileMenuOpen(false)
                                                }
                                                className="flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                                            >
                                                Get started
                                                <ArrowUpRight className="size-4" />
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>

            {!isPending && sessionError && (
                <p
                    role="alert"
                    className="border-t bg-muted px-4 py-2 text-center text-xs text-muted-foreground"
                >
                    Unable to verify your session.
                    Please refresh the page.
                </p>
            )}
        </header>
    );
}