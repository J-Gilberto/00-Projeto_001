/**
 * FinancialsService — financial dashboard and payout operations.
 *
 * Handles:
 * - Wallet balance calculation from the transactions ledger
 * - Transaction history listing
 * - Payout request creation (KYC verification is a Phase 5 integration)
 *
 * Every money amount is stored and processed in CENTS (integer) to avoid
 * floating-point arithmetic issues with financial data.
 */
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { RequestPayoutDto } from './dto/request-payout.dto';

@Injectable()
export class FinancialsService {
    constructor(private readonly prisma: PrismaService) { }

    /**
     * Calculates the couple's current wallet balance.
     * Balance = total received from gifts - total paid out - total fees.
     *
     * @param weddingId - The wedding's ID
     */
    async getWalletSummary(weddingId: string) {
        // Verify the wedding exists
        const wedding = await this.prisma.wedding.findUnique({ where: { id: weddingId } });
        if (!wedding) throw new NotFoundException('Wedding not found.');

        // Fetch all transactions for this wedding
        const transactions = await this.prisma.transaction.findMany({
            where: { weddingId },
        });

        // Aggregate totals by transaction type
        const totalReceivedCents = transactions
            .filter((t) => t.type === 'GIFT_RECEIVED')
            .reduce((sum, t) => sum + t.amountCents, 0);

        const totalPaidOutCents = transactions
            .filter((t) => t.type === 'PAYOUT')
            .reduce((sum, t) => sum + t.amountCents, 0);

        const totalFeesCents = transactions
            .filter((t) => t.type === 'FEE')
            .reduce((sum, t) => sum + t.amountCents, 0);

        const availableBalanceCents =
            totalReceivedCents - totalPaidOutCents - totalFeesCents;

        return {
            totalReceivedCents,
            totalPaidOutCents,
            totalFeesCents,
            availableBalanceCents,
            // Human-readable BRL values (for display purposes only — never compute with these)
            totalReceivedBRL: (totalReceivedCents / 100).toFixed(2),
            availableBalanceBRL: (availableBalanceCents / 100).toFixed(2),
        };
    }

    /**
     * Returns the transaction history for a wedding.
     * Ordered from newest to oldest.
     *
     * @param weddingId - The wedding's ID
     */
    async getTransactions(weddingId: string) {
        return this.prisma.transaction.findMany({
            where: { weddingId },
            orderBy: { createdAt: 'desc' },
        });
    }

    /**
     * Creates a payout request for the couple.
     * Validates that the requested amount does not exceed the available balance.
     * KYC verification is handled in Phase 5.
     *
     * @param weddingId - The wedding's ID
     * @param dto       - Payout request data (amount + PIX key)
     */
    async requestPayout(weddingId: string, dto: RequestPayoutDto) {
        // Check available balance before creating the payout request
        const { availableBalanceCents } = await this.getWalletSummary(weddingId);

        if (dto.amountCents > availableBalanceCents) {
            throw new BadRequestException(
                `Requested amount (${dto.amountCents} cents) exceeds available balance (${availableBalanceCents} cents).`,
            );
        }

        // Create the payout request — starts as PENDING until KYC is approved
        return this.prisma.payout.create({
            data: {
                weddingId,
                amountCents: dto.amountCents,
                pixKey: dto.pixKey,
                status: 'PENDING',
            },
        });
    }
}
