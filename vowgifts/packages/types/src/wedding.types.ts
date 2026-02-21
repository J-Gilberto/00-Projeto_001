/**
 * Wedding and template related shared types.
 */

/** Available wedding site visual templates */
export type WeddingTheme =
    | 'CLASSIC'  // Clássico — elegant serif typography
    | 'RUSTIC'   // Rústico — warm earth tones
    | 'BEACH'    // Praia — light blues and sandy colors
    | 'MODERN'   // Moderno — clean lines and bold typography
    | 'FLORAL';  // Floral — soft pastels and botanical elements

/** Active subscription package */
export type WeddingPackage = 'ESSENCIAL' | 'PREMIUM' | 'VIP';

/** Public wedding information visible to all guests */
export interface PublicWedding {
    id: string;
    coupleName: string;
    date?: string;
    venue?: string;
    city?: string;
    state?: string;
    slug: string;
    theme: WeddingTheme;
    isActive: boolean;
}

/** Full wedding details (only visible to the couple) */
export interface WeddingDetail extends PublicWedding {
    customDomain?: string;
    package: WeddingPackage;
    expiresAt?: string;
    createdAt: string;
}
