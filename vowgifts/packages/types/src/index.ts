/**
 * @vowgifts/types — Shared TypeScript types and interfaces
 *
 * This is the single source of truth for all type definitions
 * used across the VowGifts monorepo (frontend + backend).
 *
 * RULE: Never define duplicate interfaces in apps/. Always import from here.
 */

// Re-export all type groups from their respective files
export * from './wedding.types';
export * from './gift.types';
export * from './guest.types';
export * from './auth.types';
export * from './financial.types';
export * from './common.types';
