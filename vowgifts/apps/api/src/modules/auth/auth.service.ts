/**
 * AuthService — business logic for authentication.
 *
 * Handles:
 * - User registration (hashes passwords with bcrypt)
 * - User login (validates credentials, returns JWT tokens)
 * - Token refresh
 */

import {
    Injectable,
    UnauthorizedException,
    ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../../database/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtPayload, AuthTokens } from '@vowgifts/types';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
        private readonly config: ConfigService,
    ) { }

    /**
     * Registers a new couple account.
     * Throws ConflictException if the email is already in use.
     *
     * @param dto - Registration data (email, password, coupleName)
     * @returns The new user (without the password hash)
     */
    async register(dto: RegisterDto) {
        // Check if email is already taken
        const existing = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });
        if (existing) {
            throw new ConflictException('An account with this email already exists.');
        }

        // Hash the password with bcrypt (salt rounds: 12)
        const passwordHash = await bcrypt.hash(dto.password, 12);

        // Create the user and their wedding in a single transaction
        const user = await this.prisma.user.create({
            data: {
                email: dto.email,
                passwordHash,
                wedding: {
                    create: {
                        coupleName: dto.coupleName,
                        // Generate URL slug from couple name: "João & Gabi" -> "joao-e-gabi"
                        slug: this.generateSlug(dto.coupleName),
                    },
                },
            },
            include: { wedding: true },
        });

        // Return tokens so the user is immediately logged in after registering
        const tokens = await this.generateTokens(user.id, user.email, user.role);
        return { user: { id: user.id, email: user.email }, ...tokens };
    }

    /**
     * Logs in an existing user.
     * Throws UnauthorizedException if credentials are invalid.
     *
     * @param dto - Login credentials (email, password)
     * @returns Access and refresh tokens
     */
    async login(dto: LoginDto): Promise<AuthTokens & { userId: string }> {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });

        // Use a constant-time comparison to prevent timing attacks
        const isPasswordValid =
            user && (await bcrypt.compare(dto.password, user.passwordHash));

        if (!user || !isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password.');
        }

        const tokens = await this.generateTokens(user.id, user.email, user.role);
        return { userId: user.id, ...tokens };
    }

    /**
     * Validates a JWT payload and returns the user.
     * Called internally by JwtStrategy on every authenticated request.
     *
     * @param payload - Decoded JWT payload
     */
    async validateJwtPayload(payload: JwtPayload) {
        const user = await this.prisma.user.findUnique({
            where: { id: payload.sub },
            select: { id: true, email: true, role: true },
        });
        if (!user) {
            throw new UnauthorizedException('User no longer exists.');
        }
        return user;
    }

    // -------------------------------------------------------
    // Private helpers
    // -------------------------------------------------------

    /**
     * Generates a signed access token and refresh token for a user.
     */
    private async generateTokens(
        userId: string,
        email: string,
        role: string,
    ): Promise<AuthTokens> {
        const payload: JwtPayload = { sub: userId, email, role: role as any };

        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload),
            this.jwtService.signAsync(payload, {
                secret: this.config.get<string>('JWT_REFRESH_SECRET'),
                expiresIn: this.config.get<string>('JWT_REFRESH_EXPIRES_IN', '30d'),
            }),
        ]);

        return { accessToken, refreshToken };
    }

    /**
     * Converts a couple name to a URL-friendly slug.
     * Example: "João & Gabriela" -> "joao-e-gabriela"
     */
    private generateSlug(coupleName: string): string {
        return coupleName
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '') // remove accents
            .replace(/&/g, 'e')
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim();
    }
}
