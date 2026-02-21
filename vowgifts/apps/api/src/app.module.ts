/**
 * Root application module.
 *
 * Imports and wires together all feature modules.
 * Global modules (config, database) are configured here.
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { WeddingsModule } from './modules/weddings/weddings.module';
import { GiftsModule } from './modules/gifts/gifts.module';
import { GuestsModule } from './modules/guests/guests.module';
import { RsvpModule } from './modules/rsvp/rsvp.module';
import { GroomsmenModule } from './modules/groomsmen/groomsmen.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { FinancialsModule } from './modules/financials/financials.module';

@Module({
    imports: [
        // -------------------------------------------------------
        // ConfigModule — loads .env variables and makes them
        // available throughout the app via ConfigService.
        // isGlobal: true means we don't need to import it in every module.
        // -------------------------------------------------------
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: ['.env.local', '.env'],
        }),

        // -------------------------------------------------------
        // ThrottlerModule — rate limiting to prevent abuse.
        // Allows 100 requests per 60 seconds per IP by default.
        // -------------------------------------------------------
        ThrottlerModule.forRoot([
            {
                ttl: 60000,  // time window in milliseconds
                limit: 100,  // max requests per window
            },
        ]),

        // -------------------------------------------------------
        // DatabaseModule — global Prisma client wrapper
        // -------------------------------------------------------
        DatabaseModule,

        // -------------------------------------------------------
        // Feature modules — each is self-contained
        // -------------------------------------------------------
        AuthModule,
        UsersModule,
        WeddingsModule,
        GiftsModule,
        GuestsModule,
        RsvpModule,
        GroomsmenModule,
        PaymentsModule,
        FinancialsModule,
    ],
})
export class AppModule { }
