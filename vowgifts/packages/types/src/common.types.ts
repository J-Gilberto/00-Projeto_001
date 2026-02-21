/**
 * Common/utility types shared across the entire VowGifts platform.
 */

/** Standard API response wrapper used by all endpoints */
export interface ApiResponse<T = void> {
    /** Whether the request succeeded */
    success: boolean;
    /** The response payload */
    data?: T;
    /** Human-readable message */
    message?: string;
    /** HTTP status code */
    statusCode: number;
}

/** Pagination metadata returned with list endpoints */
export interface PaginationMeta {
    /** Total number of records matching the query */
    total: number;
    /** Current page (1-indexed) */
    page: number;
    /** Number of items per page */
    limit: number;
    /** Total number of pages */
    totalPages: number;
}

/** Paginated response wrapper */
export interface PaginatedResponse<T> {
    items: T[];
    meta: PaginationMeta;
}
