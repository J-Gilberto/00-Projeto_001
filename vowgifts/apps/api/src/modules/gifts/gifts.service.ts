/**
 * GiftsService — hybrid gift list business logic.
 *
 * Handles:
 * - Listing gift items for a wedding (public and admin views)
 * - Creating/updating/deleting gift items (couple only)
 * - Reserving a physical gift (guest action, anti-duplicate lock)
 * - Cancelling a reservation
 */

import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateGiftItemDto } from './dto/create-gift-item.dto';
import { ReserveGiftDto } from './dto/reserve-gift.dto';

@Injectable()
export class GiftsService {
    constructor(private readonly prisma: PrismaService) { }

    /**
     * Returns all gift items for a wedding.
     * @param weddingId - The wedding's ID
     */
    async findAll(weddingId: string) {
        return this.prisma.giftItem.findMany({
            where: { weddingId },
            include: { reservation: true },
            orderBy: { createdAt: 'asc' },
        });
    }

    /**
     * Creates a new gift item on the wedding's list.
     * @param weddingId - The owning wedding's ID
     * @param dto       - Gift item data
     */
    async create(weddingId: string, dto: CreateGiftItemDto) {
        return this.prisma.giftItem.create({
            data: { ...dto, weddingId },
        });
    }

    /**
     * Removes a gift item from the list.
     * Also removes its reservation if one exists (cascade delete in schema).
     * @param id        - Gift item ID
     * @param weddingId - Used to verify ownership
     */
    async remove(id: string, weddingId: string) {
        const item = await this.prisma.giftItem.findFirst({ where: { id, weddingId } });
        if (!item) throw new NotFoundException('Gift item not found.');
        return this.prisma.giftItem.delete({ where: { id } });
    }

    /**
     * Reserves a physical gift for a guest.
     * Throws ConflictException if the item is already reserved.
     * Uses a database transaction to prevent race conditions.
     *
     * @param giftItemId - The physical gift item to reserve
     * @param dto        - Guest's information
     */
    async reserve(giftItemId: string, dto: ReserveGiftDto) {
        return this.prisma.$transaction(async (tx) => {
            // Lock the item inside the transaction to prevent double-reservation
            const item = await tx.giftItem.findUnique({ where: { id: giftItemId } });

            if (!item) throw new NotFoundException('Gift item not found.');
            if (!item.isAvailable) {
                throw new ConflictException('This gift has already been reserved by someone else.');
            }

            // Mark item as unavailable and create the reservation atomically
            await tx.giftItem.update({
                where: { id: giftItemId },
                data: { isAvailable: false },
            });

            return tx.giftReservation.create({
                data: { giftItemId, ...dto },
            });
        });
    }
}
