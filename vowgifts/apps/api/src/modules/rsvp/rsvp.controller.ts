/**
 * RsvpController — RSVP endpoints.
 * Routes:
 *   POST /api/v1/rsvp/:guestId/confirm — Submit/update a guest's RSVP
 *   GET  /api/v1/rsvp/stats/:weddingId — Get RSVP stats for the couple's dashboard
 */
import { Controller, Post, Get, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RsvpService } from './rsvp.service';
import { ConfirmRsvpDto } from './dto/confirm-rsvp.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('RSVP')
@Controller('rsvp')
export class RsvpController {
    constructor(private readonly rsvpService: RsvpService) { }

    /** Public endpoint — guest submits their RSVP response */
    @ApiOperation({ summary: 'Submit RSVP response for a guest' })
    @Post(':guestId/confirm')
    confirmRsvp(@Param('guestId') guestId: string, @Body() dto: ConfirmRsvpDto) {
        return this.rsvpService.confirmRsvp(guestId, dto);
    }

    /** Couple only — get RSVP statistics for the dashboard */
    @ApiOperation({ summary: 'Get RSVP statistics for a wedding' })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Get('stats/:weddingId')
    getStats(@Param('weddingId') weddingId: string) {
        return this.rsvpService.getStats(weddingId);
    }
}
