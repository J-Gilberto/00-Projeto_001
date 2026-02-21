/**
 * JwtStrategy — Passport strategy for validating JWT access tokens.
 *
 * On every request to a guarded route:
 * 1. Extracts the Bearer token from the Authorization header
 * 2. Verifies the token signature using JWT_SECRET
 * 3. Calls validate() with the decoded payload
 * 4. Attaches the returned user to request.user
 */

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';
import { JwtPayload } from '@vowgifts/types';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(
        private readonly authService: AuthService,
        config: ConfigService,
    ) {
        super({
            // Extract token from: Authorization: Bearer <token>
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            // Automatically reject tokens that have expired
            ignoreExpiration: false,
            secretOrKey: config.get<string>('JWT_SECRET'),
        });
    }

    /**
     * Called after the token signature and expiration are verified.
     * The returned value is attached to request.user.
     *
     * @param payload - The decoded JWT payload
     */
    async validate(payload: JwtPayload) {
        const user = await this.authService.validateJwtPayload(payload);
        if (!user) {
            throw new UnauthorizedException();
        }
        return user;
    }
}
