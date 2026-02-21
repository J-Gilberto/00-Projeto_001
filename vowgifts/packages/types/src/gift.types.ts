/**
 * Gift list related shared types.
 */

/** Whether a gift is physical or virtual (cash) */
export type GiftType = 'PHYSICAL' | 'VIRTUAL';

/** Reservation status for physical gifts */
export type GiftReservationStatus = 'RESERVED' | 'CONFIRMED' | 'CANCELLED';

/** A single item on the hybrid gift list */
export interface GiftItem {
    id: string;
    name: string;
    description?: string;
    imageUrl?: string;
    price?: number;
    type: GiftType;
    isAvailable: boolean;
    externalUrl?: string;
    /** Only present if type is PHYSICAL and item was reserved */
    reservation?: GiftReservation;
}

/** A guest's reservation of a physical gift item */
export interface GiftReservation {
    id: string;
    guestName: string;
    guestEmail?: string;
    guestPhone?: string;
    message?: string;
    status: GiftReservationStatus;
    reservedAt: string;
}
