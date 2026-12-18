"use client";

import { useRouter } from "next/navigation";

import {
    ChevronDown,
    LayoutDashboard,
    LogOut,
} from "lucide-react";

import { Button } from "../ui/button";

import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuSeparator,
} from "../ui/dropdown-menu";

import type {
    NavbarUser,
} from "../../types/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

interface NavbarAccountMenuProps {
    user: NavbarUser;
    isSigningOut: boolean;
    onSignOut: () => void;
}

export default function NavbarAccountMenu({ user, isSigningOut, onSignOut }: NavbarAccountMenuProps) {
    const router = useRouter();

    return (
        <DropdownMenu>

            <DropdownMenuTrigger
                render={
                    <Button
                        type="button"
                        variant="outline"
                        disabled={isSigningOut}
                        className="h-11 cursor-pointer gap-2 rounded-full px-2.5"
                    />
                }
            >
                {/* <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold">
                    {initials}
                </span> */}

                <Avatar className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/15 font-heading text-lg font-semibold text-foreground">
                    {user.image && <AvatarImage src={user.image} alt={user.name} />}
                    <AvatarFallback className="bg-transparent">{user.name.charAt(0).toUpperCase() || "U"}</AvatarFallback>
                </Avatar>

                <span className="max-w-28 truncate text-sm font-medium">
                    {user.name}
                </span>

                <ChevronDown className="size-4 text-muted-foreground" />

            </DropdownMenuTrigger>

            <DropdownMenuContent
                align="end"
                className="w-64 rounded-xl p-1.5"
            >

                <DropdownMenuGroup>

                    <DropdownMenuLabel>

                        <div className="space-y-1 px-1 py-2">

                            <p className="truncate font-semibold text-foreground">
                                {user.name}
                            </p>

                            <p className="truncate text-xs font-normal text-muted-foreground">
                                {user.email}
                            </p>

                        </div>

                    </DropdownMenuLabel>

                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    onClick={() =>
                        router.push("/dashboard")
                    }
                    className="cursor-pointer rounded-lg"
                >
                    <LayoutDashboard className="size-4" />

                    Dashboard

                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                    disabled={isSigningOut}
                    onClick={onSignOut}
                    className="cursor-pointer rounded-lg text-destructive focus:text-destructive"
                >
                    <LogOut className="size-4" />

                    {isSigningOut
                        ? "Signing out..."
                        : "Sign out"}

                </DropdownMenuItem>

            </DropdownMenuContent>

        </DropdownMenu>
    );
}