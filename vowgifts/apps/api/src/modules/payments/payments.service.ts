/**
 * PaymentsService — payment processing stub.
 *
 * Phase 5 will implement:
 * - Stripe checkout sessions for international cards
 * - Pagar.me PIX charges for Brazilian payments
 * - Webhook handlers to credit the couple's wallet on payment confirmation
 * - 3.99% platform fee deduction before crediting the balance
 */
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class PaymentsService {
    constructor(private readonly prisma: PrismaService) { }

    /**
     * [STUB] Creates a payment intent for a virtual gift.
     * Returns a placeholder until Stripe/Pagar.me integration is implemented.
     *
     * @param giftItemId - The virtual gift to pay for
     * @param method     - Payment method: 'PIX' | 'CARD'
     */
    async createPaymentIntent(giftItemId: string, method: 'PIX' | 'CARD') {
        // TODO (Phase 5): Integrate with Stripe or Pagar.me based on method
        return {
            message: 'Payment integration coming in Phase 5.',
            giftItemId,
            method,
        };
    }
}
