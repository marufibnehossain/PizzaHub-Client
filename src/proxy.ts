import { NextRequest, NextResponse } from "next/server";
import { auth } from "./lib/auth";
import { connectMongoDB } from "./lib/mongodb";

export async function proxy(request: NextRequest) {
    const pathname = request.nextUrl.pathname;

    await connectMongoDB();
    const session = await auth.api.getSession({
        headers: request.headers,
        query: {
            disableCookieCache: true,
        },
    });

    const isAuthPage = request.nextUrl.pathname === "/sign-in" || request.nextUrl.pathname === "/sign-up";
    if (isAuthPage) {
        if (session && session.user.isBlocked !== true) {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        }
        return NextResponse.next();
    }

    if (!session) {
        return NextResponse.redirect(
            new URL("/sign-in", request.url)
        );
    }

    const role = session.user.role;

    if (session.user.isBlocked === true) {
        return NextResponse.redirect(
            new URL("/", request.url)
        );
    }

    if (role !== "customer" && role !== "vendor" && role !== "admin") {
        return NextResponse.redirect(
            new URL("/", request.url)
        );
    }

    if ((pathname === "/dashboard/vendor" || pathname === "/dashboard/vendor/") || pathname.startsWith("/dashboard/vendor") && role !== "vendor") {
        return NextResponse.redirect(
            new URL("/dashboard/access-denied", request.url)
        );
    }

    if ((pathname === "/dashboard/customer" || pathname === "/dashboard/customer/") || pathname.startsWith("/dashboard/customer") && role !== "customer") {
        return NextResponse.redirect(
            new URL("/dashboard/access-denied", request.url)
        );
    }

    if ((pathname === "/dashboard/admin" || pathname.startsWith("/dashboard/admin")) && role !== "admin") {
        return NextResponse.redirect(
            new URL("/dashboard/access-denied", request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/sign-in", "/sign-up"],
};