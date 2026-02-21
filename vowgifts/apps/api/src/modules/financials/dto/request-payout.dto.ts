/**
 * RequestPayoutDto — validation for submitting a payout request.
 * All amounts are in CENTS (integers) to avoid floating-point issues.
 */
import { IsString, IsInt, IsPositive, IsOptional, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RequestPayoutDto {
    @ApiProperty({ example: 'wedding-cuid-here', description: 'Wedding ID' })
    @IsString()
    weddingId!: string;

    @ApiProperty({ example: 50000, description: 'Amount to withdraw in cents (50000 = R$ 500,00)' })
    @IsInt()
    @IsPositive()
    amountCents!: number;

    @ApiPropertyOptional({ example: 'joao@email.com', description: 'PIX key for receiving the payment' })
    @IsOptional()
    @IsString()
    @MaxLength(200)
    pixKey?: string;
}
