/**
 * GiftsModule — manages the hybrid wedding gift list.
 * Supports physical gifts (reservation lock) and virtual gifts (cash payments).
 */
import { Module } from '@nestjs/common';
import { GiftsController } from './gifts.controller';
import { GiftsService } from './gifts.service';

@Module({
    controllers: [GiftsController],
    providers: [GiftsService],
})
export class GiftsModule { }
