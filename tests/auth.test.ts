import { describe, it, expect } from 'vitest';
import { 
  createSessionToken, 
  verifySessionToken, 
  requireRole, 
  hashPassword,
  verifyPassword,
  UserRole 
} from '../server/auth';

describe('Authentication & Role Authorization', () => {
  it('creates and verifies valid cryptographically signed session tokens', () => {
    const session = createSessionToken('usr-test-1', 'Aditi Deshmukh', 'citizen');
    expect(session.token).toMatch(/^ow_/);
    expect(session.role).toBe('citizen');

    const verified = verifySessionToken(session.token);
    expect(verified).not.toBeNull();
    expect(verified?.userId).toBe('usr-test-1');
    expect(verified?.role).toBe('citizen');
  });

  it('rejects tampered or forged tokens', () => {
    const valid = createSessionToken('usr-test-2', 'Vikram Joshi', 'coordinator');
    // Tamper with payload
    const forged = valid.token.slice(0, -5) + 'xxxxx';
    const result = verifySessionToken(forged);
    expect(result).toBeNull();
  });

  it('rejects malformed tokens', () => {
    expect(verifySessionToken('')).toBeNull();
    expect(verifySessionToken('invalid_token')).toBeNull();
    expect(verifySessionToken('ow_malformed.format')).toBeNull();
  });

  it('enforces role restrictions via middleware', () => {
    const adminSession = createSessionToken('usr-admin', 'Admin User', 'admin');
    const citizenSession = createSessionToken('usr-citizen', 'Citizen User', 'citizen');

    const adminReq: any = { userSession: adminSession };
    const citizenReq: any = { userSession: citizenSession };
    const unauthReq: any = {};

    let status = 0;
    let jsonBody: any = null;
    const res: any = {
      status: (s: number) => {
        status = s;
        return {
          json: (b: any) => { jsonBody = b; }
        };
      }
    };

    const adminMiddleware = requireRole(['admin']);

    // Admin should pass
    let calledNext = false;
    adminMiddleware(adminReq, res, () => { calledNext = true; });
    expect(calledNext).toBe(true);

    // Citizen should receive 403 Forbidden
    calledNext = false;
    adminMiddleware(citizenReq, res, () => { calledNext = true; });
    expect(calledNext).toBe(false);
    expect(status).toBe(403);
    expect(jsonBody?.error).toBe('Forbidden');

    // Unauthenticated should receive 401 Unauthorized
    calledNext = false;
    adminMiddleware(unauthReq, res, () => { calledNext = true; });
    expect(calledNext).toBe(false);
    expect(status).toBe(401);
  });

  it('securely hashes passwords with PBKDF2 and cryptographically verifies them', () => {
    const plain = 'SuperSecureSecretPhrase2026!';
    const { hash, salt } = hashPassword(plain);

    expect(hash).toBeDefined();
    expect(salt).toBeDefined();
    expect(salt.length).toBe(32); // 16 bytes hex = 32 chars
    expect(hash.length).toBe(128); // 64 bytes hex = 128 chars

    // Verifies true for correct password
    expect(verifyPassword(plain, salt, hash)).toBe(true);

    // Rejects incorrect password
    expect(verifyPassword('WrongSecretPassword!', salt, hash)).toBe(false);

    // Generates unique salt for identical passwords
    const secondHash = hashPassword(plain);
    expect(secondHash.salt).not.toBe(salt);
    expect(secondHash.hash).not.toBe(hash);
  });
});
