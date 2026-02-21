/**
 * @vowgifts/database — Shared Prisma client export.
 *
 * This package exports the shared PrismaClient instance and all
 * generated Prisma types so they can be imported by any app in the monorepo.
 *
 * Usage:
 *   import { PrismaClient } from '@vowgifts/database';
 *   import type { User, Wedding } from '@vowgifts/database';
 */

// Re-export everything from the Prisma generated client
export * from '@prisma/client';
