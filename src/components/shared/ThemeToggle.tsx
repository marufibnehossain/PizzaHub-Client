"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "../ui/button";

interface ThemeToggleProps {
    className?: string;
}

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
    const { resolvedTheme, setTheme } = useTheme();

    const handleToggle = (): void => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
    };

    return (
        <Button type="button" variant="outline" size="icon" onClick={handleToggle} aria-label="Toggle light and dark theme" title="Toggle theme" className={`relative shrink-0 cursor-pointer rounded-full size-11 ${className}`}>
            <Moon className="size-5 dark:hidden" />
            <Sun className="hidden size-5 dark:block" />
        </Button>
    );
}