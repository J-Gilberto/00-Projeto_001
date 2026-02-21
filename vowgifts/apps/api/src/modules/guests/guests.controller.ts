/**
 * GuestsController — guest management endpoints.
 *
 * Routes:
 *   GET    /api/v1/guests/:weddingId  — List all guests (couple only)
 *   POST   /api/v1/guests             — Add a guest (couple only)
 *   DELETE /api/v1/guests/:id         — Remove a guest (couple only)
 */
import { Controller, Get, Post, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { GuestsService } from './guests.service';
import { CreateGuestDto } from './dto/create-guest.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Guests')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('guests')
export class GuestsController {
    constructor(private readonly guestsService: GuestsService) { }

    /** List all guests for a wedding, optionally filtered by group name */
    @ApiOperation({ summary: 'List all guests for a wedding' })
    @Get(':weddingId')
    findAll(@Param('weddingId') weddingId: string, @Query('group') group?: string) {
        return this.guestsService.findAll(weddingId, group);
    }

    /** Add a new guest to the wedding list */
    @ApiOperation({ summary: 'Add a guest to the wedding' })
    @Post()
    create(@Body() dto: CreateGuestDto & { weddingId: string }) {
        return this.guestsService.create(dto.weddingId, dto);
    }

    /** Remove a guest from the list */
    @ApiOperation({ summary: 'Remove a guest' })
    @Delete(':id')
    remove(@Param('id') id: string, @Body('weddingId') weddingId: string) {
        return this.guestsService.remove(id, weddingId);
    }
}
