import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const response = NextResponse.next();

    // Security Headers
    const headers = response.headers;

    // X-DNS-Prefetch-Control
    headers.set("X-DNS-Prefetch-Control", "on");

    // Strict-Transport-Security (HSTS)
    headers.set(
        "Strict-Transport-Security",
        "max-age=31536000; includeSubDomains; preload"
    );

    // X-Frame-Options
    headers.set("X-Frame-Options", "SAMEORIGIN");

    // X-Content-Type-Options
    headers.set("X-Content-Type-Options", "nosniff");

    // Referrer-Policy
    headers.set("Referrer-Policy", "origin-when-cross-origin");

    // Content-Security-Policy (CSP)
    // Note: This is a basic CSP. Adjust as needed for your specific requirements (e.g., external scripts, images).
    const csp = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline';
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data:;
    font-src 'self';
    connect-src 'self';
  `
        .replace(/\s{2,}/g, " ")
        .trim();

    headers.set("Content-Security-Policy", csp);

    return response;
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
};
