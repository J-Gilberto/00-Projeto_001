/**
 * GroomsmenController — groomsmen endpoints.
 * Routes:
 *   GET    /api/v1/groomsmen/:weddingId — List groomsmen (public for manual page)
 *   POST   /api/v1/groomsmen            — Add groomsman (couple only)
 *   DELETE /api/v1/groomsmen/:id        — Remove (couple only)
 */
import { Controller, Get, Post, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { GroomsmenService } from './groomsmen.service';
import { CreateGroomsmanDto } from './dto/create-groomsman.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Groomsmen')
@Controller('groomsmen')
export class GroomsmenController {
    constructor(private readonly groomsmenService: GroomsmenService) { }

    @ApiOperation({ summary: 'List all groomsmen for a wedding' })
    @Get(':weddingId')
    findAll(@Param('weddingId') weddingId: string) {
        return this.groomsmenService.findAll(weddingId);
    }

    @ApiOperation({ summary: 'Add a groomsman/bridesmaid' })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Body() dto: CreateGroomsmanDto & { weddingId: string }) {
        return this.groomsmenService.create(dto.weddingId, dto);
    }

    @ApiOperation({ summary: 'Remove a groomsman/bridesmaid' })
    @ApiBearerAuth()
    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@Param('id') id: string, @Body('weddingId') weddingId: string) {
        return this.groomsmenService.remove(id, weddingId);
    }
}
