/**
 * JwtAuthGuard — protects routes that require authentication.
 *
 * Apply this guard to any controller or route handler that requires
 * the user to be logged in with a valid JWT.
 *
 * Usage:
 *   @UseGuards(JwtAuthGuard)
 *   @Get('profile')
 *   getProfile() { ... }
 */

import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') { }
