/**
 * @CurrentUser() — custom parameter decorator.
 *
 * Extracts the authenticated user from the request object,
 * populated by the JwtStrategy after token validation.
 *
 * Usage in a controller:
 *   @Get('profile')
 *   @UseGuards(JwtAuthGuard)
 *   getProfile(@CurrentUser() user: AuthenticatedUser) {
 *     return user;
 *   }
 */

import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { AuthenticatedUser } from '@vowgifts/types';

export const CurrentUser = createParamDecorator(
    (_data: unknown, ctx: ExecutionContext): AuthenticatedUser => {
        const request = ctx.switchToHttp().getRequest();
        // The user object is attached to the request by JwtStrategy.validate()
        return request.user as AuthenticatedUser;
    },
);
