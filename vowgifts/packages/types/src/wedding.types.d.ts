/**
 * Wedding and template related shared types.
 */
/** Available wedding site visual templates */
export type WeddingTheme = 'CLASSIC' | 'RUSTIC' | 'BEACH' | 'MODERN' | 'FLORAL';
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
