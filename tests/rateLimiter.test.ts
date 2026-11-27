import { describe, it, expect } from 'vitest';
import { createRateLimiter } from '../server/rateLimiter';

describe('Rate Limiter Middleware', () => {
  it('allows requests within threshold and sets RateLimit headers', () => {
    const limiter = createRateLimiter({
      windowMs: 60000,
      maxRequests: 3
    });

    const headers: Record<string, string> = {};
    const req: any = {
      headers: { 'x-forwarded-for': '192.168.1.100' },
      socket: {}
    };

    let status = 0;
    let jsonBody: any = null;
    const res: any = {
      setHeader: (k: string, v: string) => { headers[k] = v; },
      status: (s: number) => {
        status = s;
        return { json: (b: any) => { jsonBody = b; } };
      }
    };

    // Request 1: allowed
    let passed = false;
    limiter(req, res, () => { passed = true; });
    expect(passed).toBe(true);
    expect(headers['RateLimit-Limit']).toBe('3');
    expect(headers['RateLimit-Remaining']).toBe('2');

    // Request 2: allowed
    passed = false;
    limiter(req, res, () => { passed = true; });
    expect(passed).toBe(true);
    expect(headers['RateLimit-Remaining']).toBe('1');

    // Request 3: allowed
    passed = false;
    limiter(req, res, () => { passed = true; });
    expect(passed).toBe(true);
    expect(headers['RateLimit-Remaining']).toBe('0');

    // Request 4: blocked with HTTP 429
    passed = false;
    limiter(req, res, () => { passed = true; });
    expect(passed).toBe(false);
    expect(status).toBe(429);
    expect(jsonBody?.error).toBe('Too Many Requests');
    expect(headers['Retry-After']).toBeDefined();
  });
});
