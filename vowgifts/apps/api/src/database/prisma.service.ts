/**
 * PrismaService — database access layer.
 *
 * Extends PrismaClient and hooks into NestJS lifecycle events.
 * Use this service via dependency injection in any repository or service.
 *
 * Usage example:
 *   constructor(private readonly prisma: PrismaService) {}
 *   const user = await this.prisma.user.findUnique({ where: { id } });
 */

import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
    extends PrismaClient
    implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(PrismaService.name);

    constructor() {
        super({
            log: [
                { emit: 'event', level: 'query' },
                { emit: 'stdout', level: 'error' },
                { emit: 'stdout', level: 'warn' },
            ],
        });
    }

    /**
     * Connect to the database when the NestJS module initializes.
     * Called automatically by the NestJS lifecycle.
     */
    async onModuleInit() {
        await this.$connect();
        this.logger.log('Database connection established');
    }

    /**
     * Disconnect from the database gracefully when the application shuts down.
     * This prevents connection leaks in production.
     */
    async onModuleDestroy() {
        await this.$disconnect();
        this.logger.log('Database connection closed');
    }
}
