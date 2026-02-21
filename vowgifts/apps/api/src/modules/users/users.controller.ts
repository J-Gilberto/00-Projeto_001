/**
 * UsersController — user profile endpoints.
 *
 * Routes:
 *   GET /api/v1/users/profile — Get current user profile with wedding details
 */

import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AuthenticatedUser } from '@vowgifts/types';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    /** Returns the authenticated couple's full profile with wedding information. */
    @ApiOperation({ summary: 'Get current user profile' })
    @Get('profile')
    getProfile(@CurrentUser() user: AuthenticatedUser) {
        return this.usersService.findById(user.id);
    }
}
