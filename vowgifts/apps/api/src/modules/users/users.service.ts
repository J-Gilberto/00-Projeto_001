/**
 * UsersService — couple account management.
 * Handles profile updates and account settings.
 */

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService) { }

    /**
     * Find a user by their ID.
     * Returns user data without the password hash.
     */
    async findById(id: string) {
        return this.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                role: true,
                createdAt: true,
                wedding: {
                    select: {
                        id: true,
                        coupleName: true,
                        slug: true,
                        package: true,
                        theme: true,
                        isActive: true,
                    },
                },
            },
        });
    }
}
