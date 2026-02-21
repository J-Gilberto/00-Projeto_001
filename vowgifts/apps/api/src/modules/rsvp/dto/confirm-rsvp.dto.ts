/**
 * ConfirmRsvpDto — validation for a guest's RSVP submission.
 */
import { IsEnum, IsOptional, IsInt, IsString, Min, Max, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RsvpStatus } from '@prisma/client';

export class ConfirmRsvpDto {
    @ApiProperty({ enum: RsvpStatus, example: RsvpStatus.CONFIRMED })
    @IsEnum(RsvpStatus)
    status!: RsvpStatus;

    @ApiPropertyOptional({ example: 2, description: 'Number of people attending (including guest)' })
    @IsOptional()
    @IsInt()
    @Min(0)
    @Max(20)
    confirmedCount?: number;

    @ApiPropertyOptional({ example: 'Vegetarian diet' })
    @IsOptional()
    @IsString()
    @MaxLength(300)
    dietaryNotes?: string;

    @ApiPropertyOptional({ example: 'We are so excited! 💍' })
    @IsOptional()
    @IsString()
    @MaxLength(500)
    message?: string;
}
