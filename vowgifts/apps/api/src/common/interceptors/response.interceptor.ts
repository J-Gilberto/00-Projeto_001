/**
 * ResponseInterceptor — standardizes all success responses.
 *
 * Wraps every successful response in the ApiResponse<T> shape:
 * { success: true, statusCode, data: <original response> }
 *
 * This ensures the frontend always receives a predictable response structure.
 */

import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Response } from 'express';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const response = context.switchToHttp().getResponse<Response>();

        return next.handle().pipe(
            map((data) => ({
                success: true,
                statusCode: response.statusCode,
                data,
            })),
        );
    }
}
