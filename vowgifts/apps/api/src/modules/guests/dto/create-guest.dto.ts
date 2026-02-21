/**
 * CreateGuestDto — validation for adding a guest.
 */
import { IsString, IsOptional, IsEmail, IsInt, Min, Max, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateGuestDto {
    @ApiProperty({ example: 'Maria Silva' })
    @IsString()
    @MaxLength(200)
    name!: string;

    @ApiPropertyOptional({ example: 'maria@email.com' })
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiPropertyOptional({ example: '+55 81 99999-9999' })
    @IsOptional()
    @IsString()
    @MaxLength(20)
    phone?: string;

    @ApiPropertyOptional({ example: 'Família', description: 'Guest group for filtering' })
    @IsOptional()
    @IsString()
    @MaxLength(100)
    group?: string;

    @ApiPropertyOptional({ example: 1, description: 'Number of extra companions allowed' })
    @IsOptional()
    @IsInt()
    @Min(0)
    @Max(10)
    maxCompanions?: number;

    @ApiPropertyOptional({ example: 5, description: 'Assigned table number' })
    @IsOptional()
    @IsInt()
    @Min(1)
    tableNumber?: number;
}
