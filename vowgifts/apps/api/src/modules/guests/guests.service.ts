/**
 * GuestsService — guest list business logic.
 * Manages CRUD for guests: create, list by group, update table assignment, delete.
 */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateGuestDto } from './dto/create-guest.dto';

@Injectable()
export class GuestsService {
    constructor(private readonly prisma: PrismaService) { }

    /** Returns all guests for a wedding, optionally filtered by group. */
    async findAll(weddingId: string, group?: string) {
        return this.prisma.guest.findMany({
            where: { weddingId, ...(group ? { group } : {}) },
            include: { rsvpResponse: true },
            orderBy: { name: 'asc' },
        });
    }

    /** Creates a new guest entry for a wedding. */
    async create(weddingId: string, dto: CreateGuestDto) {
        return this.prisma.guest.create({
            data: { ...dto, weddingId },
        });
    }

    /**
     * Removes a guest from the list.
     * @param id        - Guest ID
     * @param weddingId - Used to verify the guest belongs to this wedding
     */
    async remove(id: string, weddingId: string) {
        const guest = await this.prisma.guest.findFirst({ where: { id, weddingId } });
        if (!guest) throw new NotFoundException('Guest not found.');
        return this.prisma.guest.delete({ where: { id } });
    }
}
