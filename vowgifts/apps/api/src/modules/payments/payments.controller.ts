/**
 * PaymentsController — payment endpoints stub.
 * Routes:
 *   POST /api/v1/payments/intent — Create a payment intent (PIX or CARD)
 */
import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { IsEnum, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaymentsService } from './payments.service';

// -------------------------------------------------------
// Local DTO — defined here since it's only used in this controller
// -------------------------------------------------------

/** Payment method accepted by the platform */
enum PaymentMethod {
    PIX = 'PIX',
    CARD = 'CARD',
}

class CreatePaymentIntentDto {
    @ApiProperty({ description: 'Gift item ID to pay for' })
    @IsString()
    giftItemId!: string;

    @ApiProperty({ enum: PaymentMethod, description: 'Payment method: PIX or CARD' })
    @IsEnum(PaymentMethod)
    method!: PaymentMethod;
}

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
    constructor(private readonly paymentsService: PaymentsService) { }

    /** Create a payment intent to pay for a virtual gift */
    @ApiOperation({ summary: 'Create a payment intent for a virtual gift' })
    @Post('intent')
    createPaymentIntent(@Body() dto: CreatePaymentIntentDto) {
        return this.paymentsService.createPaymentIntent(
            dto.giftItemId,
            dto.method as 'PIX' | 'CARD',
        );
    }
}
