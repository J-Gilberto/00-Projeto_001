/**
 * PaymentsModule — Stripe and Pagar.me integration.
 * Handles virtual gift payments and webhook processing.
 * Full integration with payment providers will be implemented in Phase 5.
 */
import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';

@Module({ controllers: [PaymentsController], providers: [PaymentsService] })
export class PaymentsModule { }
