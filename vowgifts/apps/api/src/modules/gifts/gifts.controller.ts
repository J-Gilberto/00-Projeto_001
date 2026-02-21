/**
 * GiftsController — gift list HTTP endpoints.
 *
 * Routes:
 *   GET    /api/v1/gifts/:weddingId          — List all gifts for a wedding (public)
 *   POST   /api/v1/gifts                     — Add a gift item (couple only)
 *   DELETE /api/v1/gifts/:id                 — Remove a gift item (couple only)
 *   POST   /api/v1/gifts/:id/reserve         — Reserve a physical gift (guest action)
 */

import { Controller, Get, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { GiftsService } from './gifts.service';
import { CreateGiftItemDto } from './dto/create-gift-item.dto';
import { ReserveGiftDto } from './dto/reserve-gift.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AuthenticatedUser } from '@vowgifts/types';

@ApiTags('Gifts')
@Controller('gifts')
export class GiftsController {
    constructor(private readonly giftsService: GiftsService) { }

    /** Public endpoint: list all available gifts for a specific wedding */
    @ApiOperation({ summary: 'List all gifts for a wedding' })
    @Get(':weddingId')
    findAll(@Param('weddingId') weddingId: string) {
        return this.giftsService.findAll(weddingId);
    }

    /** Couple only: add a new item to the gift list */
    @ApiOperation({ summary: 'Add a gift item to the list' })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post()
    create(
        @CurrentUser() user: AuthenticatedUser,
        @Body() dto: CreateGiftItemDto & { weddingId: string },
    ) {
        return this.giftsService.create(dto.weddingId, dto);
    }

    /** Couple only: remove a gift item */
    @ApiOperation({ summary: 'Remove a gift item' })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(
        @Param('id') id: string,
        @CurrentUser() user: AuthenticatedUser,
        @Body('weddingId') weddingId: string,
    ) {
        return this.giftsService.remove(id, weddingId);
    }

    /** Guest action: reserve a physical gift (anti-duplicate lock) */
    @ApiOperation({ summary: 'Reserve a physical gift item' })
    @Post(':id/reserve')
    reserve(@Param('id') id: string, @Body() dto: ReserveGiftDto) {
        return this.giftsService.reserve(id, dto);
    }
}
