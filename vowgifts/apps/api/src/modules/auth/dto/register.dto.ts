/**
 * RegisterDto — validation schema for user registration requests.
 */

import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
    @ApiProperty({ example: 'joao@vowgifts.com.br', description: "Couple's email address" })
    @IsEmail({}, { message: 'Please provide a valid email address.' })
    email!: string;

    @ApiProperty({ example: 'StrongPass123!', description: 'Password (min 8 characters)' })
    @IsString()
    @MinLength(8, { message: 'Password must be at least 8 characters long.' })
    @MaxLength(100)
    password!: string;

    @ApiProperty({ example: 'João & Gabriela', description: "Couple's display name" })
    @IsString()
    @MinLength(3, { message: 'Couple name must be at least 3 characters.' })
    @MaxLength(100)
    coupleName!: string;
}
