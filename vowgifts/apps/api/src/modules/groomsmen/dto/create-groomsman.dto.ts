/**
 * CreateGroomsmanDto — validation for adding a groomsman or bridesmaid.
 */
import { IsString, IsOptional, IsEmail, IsEnum, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { GroomsmanRole } from '@prisma/client';

export class CreateGroomsmanDto {
    @ApiProperty({ example: 'Carlos Mendes' })
    @IsString()
    @MaxLength(200)
    name!: string;

    @ApiProperty({ enum: GroomsmanRole, example: GroomsmanRole.GROOMSMAN })
    @IsEnum(GroomsmanRole)
    role!: GroomsmanRole;

    @ApiPropertyOptional({ example: 'carlos@email.com' })
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiPropertyOptional({ example: '+55 81 99999-0000' })
    @IsOptional()
    @IsString()
    @MaxLength(20)
    phone?: string;

    @ApiPropertyOptional({ example: '#5C3E6E', description: 'Hex color for attire' })
    @IsOptional()
    @IsString()
    @MaxLength(7)
    colorPalette?: string;

    @ApiPropertyOptional({ example: 'Suit: dark navy, no tie required.' })
    @IsOptional()
    @IsString()
    @MaxLength(500)
    notes?: string;
}
