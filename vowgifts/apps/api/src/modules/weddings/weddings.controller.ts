/**
 * WeddingsController — wedding event endpoints.
 *
 * Routes:
 *   GET  /api/v1/weddings/mine          — Get the couple's own wedding details
 *   GET  /api/v1/weddings/public/:slug  — Get a public wedding page by URL slug
 */

import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { WeddingsService } from './weddings.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AuthenticatedUser } from '@vowgifts/types';

@ApiTags('Weddings')
@Controller('weddings')
export class WeddingsController {
    constructor(private readonly weddingsService: WeddingsService) { }

    /** Returns the authenticated couple's wedding data. */
    @ApiOperation({ summary: "Get the couple's wedding details" })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get('mine')
    getMyWedding(@CurrentUser() user: AuthenticatedUser) {
        return this.weddingsService.findByUserId(user.id);
    }

    /**
     * Public endpoint — returns a wedding page by its URL slug.
     * Used by guests to view the couple's site.
     */
    @ApiOperation({ summary: 'Get public wedding page by slug' })
    @Get('public/:slug')
    getPublicWedding(@Param('slug') slug: string) {
        return this.weddingsService.findBySlug(slug);
    }
}
