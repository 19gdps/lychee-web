import pino from 'pino';
import { dev } from '$app/env';

const stream = dev ? (await import('pino-pretty')).default({ colorize: true }) : undefined;

export const logger = pino({ level: process.env.LOG_LEVEL ?? (dev ? 'debug' : 'info') }, stream);
