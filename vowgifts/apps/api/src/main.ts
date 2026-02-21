/**
 * Application entry point.
 *
 * Bootstraps the NestJS application with global configurations:
 * - Global validation pipe (class-validator)
 * - Global exception filter
 * - Swagger API documentation
 * - CORS policy
 * - Security headers
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

async function bootstrap() {
    const logger = new Logger('Bootstrap');
    const app = await NestFactory.create(AppModule);

    // -------------------------------------------------------
    // Global prefix — all routes start with /api/v1
    // -------------------------------------------------------
    app.setGlobalPrefix('api/v1');

    // -------------------------------------------------------
    // CORS — allow requests from the Next.js frontend
    // -------------------------------------------------------
    app.enableCors({
        origin: process.env.FRONTEND_URL || 'http://localhost:3000',
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    });

    // -------------------------------------------------------
    // Global validation pipe
    // - whitelist: strips unknown properties from request bodies
    // - forbidNonWhitelisted: throws error if unknown props are sent
    // - transform: automatically converts primitives to their declared types
    // -------------------------------------------------------
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
            transformOptions: { enableImplicitConversion: true },
        }),
    );

    // -------------------------------------------------------
    // Global exception filter — standardizes all error responses
    // -------------------------------------------------------
    app.useGlobalFilters(new HttpExceptionFilter());

    // -------------------------------------------------------
    // Global response interceptor — wraps all responses in ApiResponse shape
    // -------------------------------------------------------
    app.useGlobalInterceptors(new ResponseInterceptor());

    // -------------------------------------------------------
    // Swagger API documentation (only in development)
    // Accessible at: http://localhost:3001/api/docs
    // -------------------------------------------------------
    if (process.env.NODE_ENV !== 'production') {
        const config = new DocumentBuilder()
            .setTitle('VowGifts API')
            .setDescription(
                'REST API for the VowGifts wedding platform — gift lists, RSVP, groomsmen, and payments.',
            )
            .setVersion('1.0')
            .addBearerAuth()
            .build();

        const document = SwaggerModule.createDocument(app, config);
        SwaggerModule.setup('api/docs', app, document);

        logger.log('Swagger docs available at http://localhost:3001/api/docs');
    }

    // -------------------------------------------------------
    // Start the HTTP server
    // -------------------------------------------------------
    const port = process.env.API_PORT || 3001;
    await app.listen(port);
    logger.log(`VowGifts API is running on: http://localhost:${port}/api/v1`);
}

bootstrap();
