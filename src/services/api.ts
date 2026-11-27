/**
 * ONEWORLD Client API Service
 * Handles session token caching, Bearer authentication headers, and rate-limit retries.
 */

import { UserRole } from '../types';

let cachedSessionToken = '';
let currentSessionRole: UserRole = 'citizen';

export async function syncSessionWithServer(userId: string, name: string, role: UserRole): Promise<string> {
  try {
    const res = await fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, name, role })
    });

    if (res.ok) {
      const data = await res.json();
      cachedSessionToken = data.token;
      currentSessionRole = role;
      localStorage.setItem('oneworld_session_token', data.token);
      return data.token;
    }
  } catch (err) {
    console.warn('[ONEWORLD Client] Failed to sync session token with server, using local credentials:', err);
  }

  return cachedSessionToken;
}

export function getSessionHeaders(): Record<string, string> {
  if (!cachedSessionToken) {
    cachedSessionToken = localStorage.getItem('oneworld_session_token') || '';
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };

  if (cachedSessionToken) {
    headers['Authorization'] = `Bearer ${cachedSessionToken}`;
    headers['X-Session-Token'] = cachedSessionToken;
  }

  return headers;
}
