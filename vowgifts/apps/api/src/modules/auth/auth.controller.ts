/**
 * AuthController — exposes authentication HTTP endpoints.
 *
 * Routes:
 *   POST /api/v1/auth/register  — Create a new couple account
 *   POST /api/v1/auth/login     — Login and receive JWT tokens
 *   GET  /api/v1/auth/me        — Get the current authenticated user
 */

import { Controller, Post, Get, Body, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AuthenticatedUser } from '@vowgifts/types';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    /**
     * Register a new couple account.
     * Returns JWT tokens immediately so the user is logged in right away.
     */
    @ApiOperation({ summary: 'Register a new couple account' })
    @Post('register')
    register(@Body() dto: RegisterDto) {
        return this.authService.register(dto);
    }

    /**
     * Login with email and password.
     * Returns access token (7 days) and refresh token (30 days).
     */
    @ApiOperation({ summary: 'Login with email and password' })
    @Post('login')
    @HttpCode(HttpStatus.OK)   // Override default 201 to 200 for login
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }

    /**
     * Returns the currently authenticated user's profile.
     * Requires a valid JWT in the Authorization header.
     */
    @ApiOperation({ summary: 'Get current authenticated user' })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get('me')
    getMe(@CurrentUser() user: AuthenticatedUser) {
        return user;
    }
}
