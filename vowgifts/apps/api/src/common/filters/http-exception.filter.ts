/**
 * HttpExceptionFilter — global exception handler.
 *
 * Catches all thrown HttpExceptions and formats them into a
 * standardized error response shape: { success, statusCode, message, error }.
 *
 * This ensures every error response across the API looks the same,
 * making it predictable for the frontend to handle.
 */

import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(HttpExceptionFilter.name);

    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();
        const statusCode = exception.getStatus();

        // Extract the error message (can be string or object from class-validator)
        const exceptionResponse = exception.getResponse();
        const message =
            typeof exceptionResponse === 'object' && 'message' in exceptionResponse
                ? (exceptionResponse as any).message
                : exception.message;

        // Log all server errors for debugging
        if (statusCode >= HttpStatus.INTERNAL_SERVER_ERROR) {
            this.logger.error(
                `[${request.method}] ${request.url} — ${statusCode} — ${JSON.stringify(message)}`,
                exception.stack,
            );
        }

        response.status(statusCode).json({
            success: false,
            statusCode,
            message,
            timestamp: new Date().toISOString(),
            path: request.url,
        });
    }
}
