import { createHash, timingSafeEqual } from 'node:crypto';
import type { RequestHandler } from 'express';
import { env } from '../config/env.js';
import { HttpError } from '../utils/HttpError.js';

const digest = (value: string) => createHash('sha256').update(value).digest();

/** For scheduled jobs: the caller must send `Authorization: Bearer <CRON_SECRET>`. */
export const requireCronSecret: RequestHandler = (req, _res, next) => {
  if (!env.cronSecret) throw new HttpError(503, 'Scheduled jobs are not configured: set CRON_SECRET');
  const [scheme, token] = (req.headers.authorization ?? '').split(' ');
  if (scheme !== 'Bearer' || !token || !timingSafeEqual(digest(token), digest(env.cronSecret))) {
    throw new HttpError(401, 'Invalid job secret');
  }
  next();
};
