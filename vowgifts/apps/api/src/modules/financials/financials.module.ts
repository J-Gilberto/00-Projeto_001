/**
 * FinancialsModule — wallet balance, transactions, and KYC-gated payouts.
 * Provides the couple's financial dashboard and payout request flow.
 */
import { Module } from '@nestjs/common';
import { FinancialsController } from './financials.controller';
import { FinancialsService } from './financials.service';

@Module({ controllers: [FinancialsController], providers: [FinancialsService] })
export class FinancialsModule { }
