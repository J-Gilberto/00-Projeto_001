/**
 * Financial and payment related shared types.
 */

/** Type of financial transaction */
export type TransactionType = 'GIFT_RECEIVED' | 'PAYOUT' | 'REFUND' | 'FEE';

/** Status of a payout request */
export type PayoutStatus = 'PENDING' | 'APPROVED' | 'COMPLETED' | 'REJECTED';

/** A ledger entry for money movement */
export interface Transaction {
    id: string;
    type: TransactionType;
    /** Amount in cents (e.g. 10000 = R$ 100.00) */
    amountCents: number;
    currency: string;
    description?: string;
    createdAt: string;
}

/** A withdrawal request from the couple */
export interface Payout {
    id: string;
    amountCents: number;
    status: PayoutStatus;
    pixKey?: string;
    rejectionReason?: string;
    requestedAt: string;
    processedAt?: string;
}

/** Summary of the couple's wallet balance */
export interface WalletSummary {
    /** Total amount received from virtual gifts (cents) */
    totalReceivedCents: number;
    /** Total paid out to the couple (cents) */
    totalPaidOutCents: number;
    /** Total platform fees deducted (cents) */
    totalFeesCents: number;
    /** Current available balance for withdrawal (cents) */
    availableBalanceCents: number;
}
