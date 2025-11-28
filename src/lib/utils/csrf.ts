import { headers } from "next/headers";

/**
 * Generates a CSRF token.
 * In a real application, this should be generated on the server and stored in a secure cookie.
 */
export function generateCsrfToken(): string {
    return crypto.randomUUID();
}

/**
 * Validates a CSRF token.
 * @param token - The token to validate.
 * @returns True if valid, false otherwise.
 */
export function validateCsrfToken(token: string | null): boolean {
    // In a real app, verify against the stored token
    return !!token && token.length > 0;
}

/**
 * Gets the CSRF token from the request headers.
 */
export async function getCsrfTokenFromHeaders(): Promise<string | null> {
    const headersList = await headers();
    return headersList.get("x-csrf-token");
}
