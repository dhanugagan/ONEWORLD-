import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';

export type UserRole = 'citizen' | 'org_lead' | 'analyst' | 'coordinator' | 'admin';

export interface AuthSession {
  userId: string;
  name: string;
  role: UserRole;
  orgId?: string;
  token: string;
  createdAt: number;
}

// Server-side active session store
const sessionRegistry = new Map<string, AuthSession>();

// Secret key for HMAC token signing (falls back to an ephemeral process key if not in env)
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

/**
 * Generates a signed session token for a given user & role
 */
export function createSessionToken(userId: string, name: string, role: UserRole, orgId?: string): AuthSession {
  const timestamp = Date.now();
  const payload = `${userId}:${role}:${timestamp}`;
  const signature = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  const token = `ow_${Buffer.from(payload).toString('base64url')}.${signature}`;

  const session: AuthSession = {
    userId,
    name,
    role,
    orgId,
    token,
    createdAt: timestamp
  };

  sessionRegistry.set(token, session);
  return session;
}

/**
 * Validates a signed session token
 */
export function verifySessionToken(token: string): AuthSession | null {
  if (!token || !token.startsWith('ow_')) return null;

  // Check in-memory registry first
  if (sessionRegistry.has(token)) {
    return sessionRegistry.get(token)!;
  }

  // Cryptographic verification of token parts
  try {
    const raw = token.slice(3);
    const [encodedPayload, signature] = raw.split('.');
    if (!encodedPayload || !signature) return null;

    const payload = Buffer.from(encodedPayload, 'base64url').toString('utf8');
    const expectedSignature = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');

    if (crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature))) {
      const [userId, role, timestampStr] = payload.split(':');
      const session: AuthSession = {
        userId,
        name: 'Authenticated User',
        role: role as UserRole,
        token,
        createdAt: parseInt(timestampStr, 10)
      };
      sessionRegistry.set(token, session);
      return session;
    }
  } catch {
    return null;
  }

  return null;
}

// Extend Express Request interface to include session
declare global {
  namespace Express {
    interface Request {
      userSession?: AuthSession;
    }
  }
}

/**
 * Middleware: Extracts Authorization Bearer token or cookie, populates req.userSession
 */
export function authenticateRequest(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  let token = '';

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7).trim();
  } else if (req.headers['x-session-token']) {
    token = (req.headers['x-session-token'] as string).trim();
  }

  if (token) {
    const session = verifySessionToken(token);
    if (session) {
      req.userSession = session;
    }
  }

  next();
}

/**
 * Middleware: Requires a valid session token (returns 401 if missing/invalid)
 */
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.userSession) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Authentication token required for this operation.'
    });
  }
  next();
}

/**
 * Middleware: Requires specific roles (returns 403 Forbidden if role insufficient)
 */
export function requireRole(allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.userSession) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Authentication required.'
      });
    }

    if (!allowedRoles.includes(req.userSession.role)) {
      return res.status(403).json({
        error: 'Forbidden',
        message: `Insufficient permissions. Operation requires one of: [${allowedRoles.join(', ')}]. Current role: ${req.userSession.role}.`
      });
    }

    next();
  };
}

/**
 * Cryptographically hashes a user password using PBKDF2-SHA512 with a cryptographically secure random salt
 * 100,000 iterations for brute-force resistance
 */
export function hashPassword(plainPassword: string): { hash: string; salt: string } {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.pbkdf2Sync(plainPassword, salt, 100000, 64, 'sha512');
  return {
    hash: derivedKey.toString('hex'),
    salt
  };
}

/**
 * Constant-time verification of a password against stored salt and hash
 */
export function verifyPassword(plainPassword: string, salt: string, storedHash: string): boolean {
  try {
    const derivedKey = crypto.pbkdf2Sync(plainPassword, salt, 100000, 64, 'sha512');
    const derivedHashBuf = Buffer.from(derivedKey.toString('hex'), 'hex');
    const storedHashBuf = Buffer.from(storedHash, 'hex');
    if (derivedHashBuf.length !== storedHashBuf.length) return false;
    return crypto.timingSafeEqual(derivedHashBuf, storedHashBuf);
  } catch {
    return false;
  }
}
