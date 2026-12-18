import type { Metadata } from "next";
import { Outfit, DM_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { Toaster } from "../components/ui/sonner";
import ThemeProvider from "../components/shared/ThemeProvider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "PizzaHub — Discover Your Favourite Slice",
        template: "%s | PizzaHub",
    },
    description: "Discover delicious pizzas from local vendors, explore diverse menus and manage your orders through PizzaHub.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable} ${caveat.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
