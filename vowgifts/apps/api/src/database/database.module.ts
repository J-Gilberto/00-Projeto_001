/**
 * DatabaseModule — provides the PrismaService globally.
 *
 * This module wraps the Prisma client and makes it available
 * throughout the entire application via dependency injection.
 * Import this module in AppModule only; everywhere else use PrismaService directly.
 */

import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global()   // Makes PrismaService available everywhere without re-importing
@Module({
    providers: [PrismaService],
    exports: [PrismaService],
})
export class DatabaseModule { }
