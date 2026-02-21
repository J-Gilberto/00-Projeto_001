/**
 * GroomsmenService — groomsmen CRUD operations.
 */
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { CreateGroomsmanDto } from './dto/create-groomsman.dto';

@Injectable()
export class GroomsmenService {
    constructor(private readonly prisma: PrismaService) { }

    /** Returns all groomsmen/bridesmaids for a wedding. */
    async findAll(weddingId: string) {
        return this.prisma.groomsman.findMany({
            where: { weddingId },
            orderBy: [{ role: 'asc' }, { name: 'asc' }],
        });
    }

    /** Adds a new groomsman or bridesmaid to the wedding party. */
    async create(weddingId: string, dto: CreateGroomsmanDto) {
        return this.prisma.groomsman.create({ data: { ...dto, weddingId } });
    }

    /** Removes a groomsman, verifying wedding ownership. */
    async remove(id: string, weddingId: string) {
        const entry = await this.prisma.groomsman.findFirst({ where: { id, weddingId } });
        if (!entry) throw new NotFoundException('Groomsman not found.');
        return this.prisma.groomsman.delete({ where: { id } });
    }
}
