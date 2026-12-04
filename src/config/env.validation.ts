// src/config/env.validation.ts   (Environment Variables Validation)

import Joi from 'joi';

export type NodeEnv = 'development' | 'production' | 'test';

export interface EnvVars {
  NODE_ENV: NodeEnv;
  PORT: number;
  API_PREFIX: string;
  DATABASE_URL: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  BCRYPT_SALT_ROUNDS: number;
  CORS_ORIGIN: string;
  RESTAURANT_NAME: string;
  TAX_RATE: number;
}

export const envValidationSchema = Joi.object<EnvVars, true>({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().port().default(3000),
  API_PREFIX: Joi.string().pattern(/^\S+$/).required(),
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgresql'] })
    .required(),
  JWT_SECRET: Joi.string().min(32).required(),
  JWT_EXPIRES_IN: Joi.string()
    .pattern(/^\d+[smhd]$/)
    .required(),
  BCRYPT_SALT_ROUNDS: Joi.number().integer().min(8).max(14).default(10),
  CORS_ORIGIN: Joi.string().uri().required(),
  RESTAURANT_NAME: Joi.string().min(3).max(50).required(),
  TAX_RATE: Joi.number().min(0).max(1).required(),
}).prefs({
  abortEarly: false,
  allowUnknown: true,
  convert: true,
});