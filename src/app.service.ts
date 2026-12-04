// src/app.service.ts (agrega ConfigService)

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { EnvVars } from './config/env.validation.js';

@Injectable()
export class AppService {
  constructor(private readonly configService: ConfigService<EnvVars, true>) {}

   getInfo() {
    return {
      status: 'ok',
      
      restaurant: this.configService.getOrThrow('RESTAURANT_NAME', {
        infer: true,
      }),
      
      environment: this.configService.get('NODE_ENV', { infer: true }),
      timestamp: new Date().toISOString(),
      
    };
  }
}
