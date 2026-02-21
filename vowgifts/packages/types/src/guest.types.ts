/**
 * Guest and RSVP related shared types.
 */

/** Guest RSVP confirmation status */
export type RsvpStatus = 'PENDING' | 'CONFIRMED' | 'DECLINED' | 'MAYBE';

/** Groomsman role in the wedding party */
export type GroomsmanRole = 'GROOMSMAN' | 'BRIDESMAID';

/** A single wedding guest */
export interface Guest {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    group?: string;
    maxCompanions: number;
    tableNumber?: number;
    notes?: string;
    rsvpResponse?: RsvpResponse;
}

/** A guest's RSVP response */
export interface RsvpResponse {
    id: string;
    status: RsvpStatus;
    confirmedCount: number;
    dietaryNotes?: string;
    message?: string;
    respondedAt?: string;
}

/** A groomsman or bridesmaid */
export interface Groomsman {
    id: string;
    name: string;
    role: GroomsmanRole;
    email?: string;
    phone?: string;
    photoUrl?: string;
    colorPalette?: string;
    notes?: string;
}
