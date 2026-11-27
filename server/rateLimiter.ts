import { Request, Response, NextFunction } from 'express';

interface RateLimitStore {
  [key: string]: {
    count: number;
    resetTime: number;
  };
}

export interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
  message?: string;
}

export function createRateLimiter(options: RateLimitOptions) {
  const store: RateLimitStore = {};
  const { windowMs, maxRequests, message = 'Rate limit exceeded. Please wait before submitting more requests.' } = options;

  // Periodic cleanup of stale entries every 5 minutes
  setInterval(() => {
    const now = Date.now();
    for (const key in store) {
      if (store[key].resetTime <= now) {
        delete store[key];
      }
    }
  }, 5 * 60 * 1000).unref();

  return (req: Request, res: Response, next: NextFunction) => {
    // Determine client identifier: X-Forwarded-For or socket IP
    const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
    const now = Date.now();

    if (!store[clientIp] || store[clientIp].resetTime <= now) {
      store[clientIp] = {
        count: 1,
        resetTime: now + windowMs
      };
    } else {
      store[clientIp].count += 1;
    }

    const remaining = Math.max(0, maxRequests - store[clientIp].count);
    const resetSeconds = Math.ceil((store[clientIp].resetTime - now) / 1000);

    res.setHeader('RateLimit-Limit', maxRequests.toString());
    res.setHeader('RateLimit-Remaining', remaining.toString());
    res.setHeader('RateLimit-Reset', resetSeconds.toString());

    if (store[clientIp].count > maxRequests) {
      res.setHeader('Retry-After', resetSeconds.toString());
      return res.status(429).json({
        error: 'Too Many Requests',
        message,
        retryAfterSeconds: resetSeconds
      });
    }

    next();
  };
}
