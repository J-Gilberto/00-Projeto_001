/**
 * WeddingsService — wedding event management.
 * Handles CRUD for wedding details: date, venue, theme, domain, package.
 */

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class WeddingsService {
    constructor(private readonly prisma: PrismaService) { }

    /**
     * Get the wedding owned by a specific user.
     * Throws NotFoundException if the user has no wedding (should not happen in production).
     */
    async findByUserId(userId: string) {
        const wedding = await this.prisma.wedding.findUnique({
            where: { userId },
        });
        if (!wedding) {
            throw new NotFoundException('Wedding not found for this user.');
        }
        return wedding;
    }

    /**
     * Get a wedding by its public URL slug (used for the public couple site).
     * @param slug - URL slug e.g. "joao-e-gabriela"
     */
    async findBySlug(slug: string) {
        const wedding = await this.prisma.wedding.findUnique({
            where: { slug },
            include: {
                giftItems: { where: { isAvailable: true } },
            },
        });
        if (!wedding) {
            throw new NotFoundException('Wedding page not found.');
        }
        return wedding;
    }
}
