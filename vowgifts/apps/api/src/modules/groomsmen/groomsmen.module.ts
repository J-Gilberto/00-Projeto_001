/**
 * GroomsmenModule — Groomsmen Manual management.
 * Provides the digital manual for groomsmen/bridesmaids with
 * attire colors, schedule, and event rules.
 */
import { Module } from '@nestjs/common';
import { GroomsmenController } from './groomsmen.controller';
import { GroomsmenService } from './groomsmen.service';

@Module({ controllers: [GroomsmenController], providers: [GroomsmenService] })
export class GroomsmenModule { }
