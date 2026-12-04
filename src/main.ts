// src/main.ts    (agrega ConfigService y sin import 'dotenv/config')

import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import type { EnvVars } from './config/env.validation.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService<EnvVars, true>);

  app.setGlobalPrefix(configService.getOrThrow('API_PREFIX', { infer: true }));
  app.enableCors({ 
    
    origin: configService.getOrThrow('CORS_ORIGIN', { infer: true }),
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const port = configService.get('PORT', { infer: true });
  await app.listen(port);
  console.log(`🍽️  API escuchando en http://localhost:${port}`);
}
await bootstrap();
