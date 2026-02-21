/**
 * Authentication-related shared types.
 */

/** The data encoded inside a JWT access token */
export interface JwtPayload {
    /** User ID (cuid) */
    sub: string;
    /** User's email address */
    email: string;
    /** User role: COUPLE or ADMIN */
    role: 'COUPLE' | 'ADMIN';
    /** Issued at (Unix timestamp) */
    iat?: number;
    /** Expiration (Unix timestamp) */
    exp?: number;
}

/** Shape of the authenticated user attached to the request by Passport */
export interface AuthenticatedUser {
    id: string;
    email: string;
    role: 'COUPLE' | 'ADMIN';
}

/** Login request body */
export interface LoginDto {
    email: string;
    password: string;
}

/** Tokens returned after successful login */
export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
}
