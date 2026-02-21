/**
 * FinancialsController — financial dashboard endpoints.
 *
 * Routes (all require authentication):
 *   GET  /api/v1/financials/wallet/:weddingId      — Get wallet balance summary
 *   GET  /api/v1/financials/transactions/:weddingId — Get transaction history
 *   POST /api/v1/financials/payout                  — Request a payout
 */
import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { FinancialsService } from './financials.service';
import { RequestPayoutDto } from './dto/request-payout.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AuthenticatedUser } from '@vowgifts/types';

@ApiTags('Financials')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('financials')
export class FinancialsController {
    constructor(private readonly financialsService: FinancialsService) { }

    /** Returns the couple's wallet summary: total received, fees, available balance */
    @ApiOperation({ summary: 'Get wallet balance summary' })
    @Get('wallet/:weddingId')
    getWalletSummary(@Param('weddingId') weddingId: string) {
        return this.financialsService.getWalletSummary(weddingId);
    }

    /** Returns the full transaction history (gifts received, fees, payouts) */
    @ApiOperation({ summary: 'Get transaction history' })
    @Get('transactions/:weddingId')
    getTransactions(@Param('weddingId') weddingId: string) {
        return this.financialsService.getTransactions(weddingId);
    }

    /** Submits a payout withdrawal request (validated against available balance) */
    @ApiOperation({ summary: 'Request a payout withdrawal' })
    @Post('payout')
    requestPayout(
        @CurrentUser() _user: AuthenticatedUser,
        @Body() dto: RequestPayoutDto,
    ) {
        return this.financialsService.requestPayout(dto.weddingId, dto);
    }
}
