/**
 * CreateGiftItemDto — validation for creating a new gift list item.
 */

import { IsString, IsOptional, IsEnum, IsNumber, IsUrl, IsPositive, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { GiftType } from '@prisma/client';

export class CreateGiftItemDto {
    @ApiProperty({ example: 'Kitchen Aid Mixer' })
    @IsString()
    @MaxLength(200)
    name!: string;

    @ApiPropertyOptional({ example: 'Red, 5L capacity' })
    @IsOptional()
    @IsString()
    @MaxLength(500)
    description?: string;

    @ApiPropertyOptional({ example: 'https://example.com/image.jpg' })
    @IsOptional()
    @IsUrl()
    imageUrl?: string;

    @ApiPropertyOptional({ example: 349.90, description: 'Required for VIRTUAL gifts' })
    @IsOptional()
    @IsNumber()
    @IsPositive()
    price?: number;

    @ApiProperty({ enum: GiftType, example: GiftType.VIRTUAL })
    @IsEnum(GiftType)
    type!: GiftType;

    @ApiPropertyOptional({ example: 'https://shopee.com.br/kitchen-aid' })
    @IsOptional()
    @IsUrl()
    externalUrl?: string;
}
