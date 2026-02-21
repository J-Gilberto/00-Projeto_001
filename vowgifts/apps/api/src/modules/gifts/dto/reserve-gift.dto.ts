/**
 * ReserveGiftDto — validation for a guest reserving a physical gift.
 */

import { IsString, IsOptional, IsEmail, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ReserveGiftDto {
    @ApiProperty({ example: 'Maria Silva' })
    @IsString()
    @MaxLength(200)
    guestName!: string;

    @ApiPropertyOptional({ example: 'maria@email.com' })
    @IsOptional()
    @IsEmail()
    guestEmail?: string;

    @ApiPropertyOptional({ example: '+55 81 99999-9999' })
    @IsOptional()
    @IsString()
    @MaxLength(20)
    guestPhone?: string;

    @ApiPropertyOptional({ example: 'Parabéns! Com muito amor 💕' })
    @IsOptional()
    @IsString()
    @MaxLength(500)
    message?: string;
}
