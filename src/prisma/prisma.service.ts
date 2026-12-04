// src/prisma/prisma.service.ts

//import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import type { EnvVars } from '../config/env.validation.js';
import { PrismaClient } from '../generated/prisma/client.js';

@Injectable()

export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{

  constructor(configService: ConfigService<EnvVars, true>) {
    const adapter = new PrismaPg({

      connectionString: configService.getOrThrow('DATABASE_URL', {
        infer: true,
      }),
    });

    const nodeEnv = configService.get('NODE_ENV', { infer: true });
    super({
      adapter,

      log: nodeEnv === 'development' ? ['warn', 'error'] : ['error'],
    });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
