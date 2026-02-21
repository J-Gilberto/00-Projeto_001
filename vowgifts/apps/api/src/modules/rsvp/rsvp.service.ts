/**
 * RsvpService — RSVP business logic.
 * Handles creating and updating RSVP responses for guests.
 * WhatsApp API integration will be implemented in Phase 5.
 */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { ConfirmRsvpDto } from './dto/confirm-rsvp.dto';

@Injectable()
export class RsvpService {
    constructor(private readonly prisma: PrismaService) { }

    /**
     * Submits or updates an RSVP response for a guest.
     * Creates the RsvpResponse record if it doesn't exist, or updates it.
     *
     * @param guestId - The guest's ID
     * @param dto     - RSVP confirmation data
     */
    async confirmRsvp(guestId: string, dto: ConfirmRsvpDto) {
        // Verify the guest exists before creating an RSVP
        const guest = await this.prisma.guest.findUnique({ where: { id: guestId } });
        if (!guest) throw new NotFoundException('Guest not found.');

        // Upsert: create if not exists, update if exists
        return this.prisma.rsvpResponse.upsert({
            where: { guestId },
            create: {
                guestId,
                status: dto.status,
                confirmedCount: dto.confirmedCount ?? 1,
                dietaryNotes: dto.dietaryNotes,
                message: dto.message,
                respondedAt: new Date(),
            },
            update: {
                status: dto.status,
                confirmedCount: dto.confirmedCount ?? 1,
                dietaryNotes: dto.dietaryNotes,
                message: dto.message,
                respondedAt: new Date(),
            },
        });
    }

    /** Returns RSVP statistics for a wedding (total, confirmed, pending, declined). */
    async getStats(weddingId: string) {
        const guests = await this.prisma.guest.findMany({
            where: { weddingId },
            include: { rsvpResponse: true },
        });

        // Aggregate stats from the guest list — no raw SQL needed
        return {
            total: guests.length,
            confirmed: guests.filter((g) => g.rsvpResponse?.status === 'CONFIRMED').length,
            declined: guests.filter((g) => g.rsvpResponse?.status === 'DECLINED').length,
            pending: guests.filter((g) => !g.rsvpResponse || g.rsvpResponse.status === 'PENDING').length,
            maybe: guests.filter((g) => g.rsvpResponse?.status === 'MAYBE').length,
        };
    }
}
