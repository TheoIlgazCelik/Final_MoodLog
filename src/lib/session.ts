import 'server-only';

// Might want to move some of this into
// session-cookie so that there is support for edgeRuntime

import { cookies } from 'next/headers';

import { encrypt, decrypt } from '@/lib/session-cookie';

import * as crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';

import db from '@/lib/db';
import { sessionsTable } from '@/lib/schema';
import { eq } from 'drizzle-orm';

const sessionTimeoutSeconds = 60 * 60 * 24 * 7; // 1 week

function secureRandomString(): string {
  // Should have 100+ bits of entropy
  return crypto.randomBytes(16).toString('base64');
}

function getEpoch() {
  return Math.round(new Date().getTime() / 1000);
}

function hashSecret(secret: string): string {
  const hash = crypto.createHash('sha256');
  const digest = hash.update(secret).digest('base64');
  
  return digest;
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

export function safeSecretEqual(secretHash, secret) {
  return safeEqual(secretHash, hashSecret(secret));
}

export async function createSession(userId): void {
  const expiresAt = getEpoch () + sessionTimeoutSeconds;
  const secret = secureRandomString();
  const secretHash = hashSecret(secret);

  // Create the database session  
  const [{ id: sessionId }] = await db
    .insert(sessionsTable)
    .values({userId: userId, secretHash: secretHash, expiresAt: expiresAt})
    .returning({
      id: sessionsTable.id, 
    });

  // Encrypt and store the session data
  const session = await encrypt({
    id: sessionId, 
    secret: secret, 
    expiresAt: expiresAt,
  });
  const cookieStore = await cookies();
  cookieStore.set('session', session, {
    httpOnly: true,
    secure: true,
    maxAge: sessionTimeoutSeconds,
    sameSite: 'lax',
    path: '/',
  });
}

// Maybe seperate session-cookies and session ?

export async function deleteSession() {
  const cookieStore = await cookies();
  const cookie = cookieStore.get('session')?.value;
  
  // Delete session cookie
  cookieStore.delete('session');

  // Decrypt the session data  
  const session = await decrypt(cookie);
  if (!session) return;

  // Delete the database session
  await db.delete(sessionsTable)
          .where(eq(sessionsTable.id, session.id));
}

export async function verifyCookieSession(cookie) {
  const session = await decrypt(cookie);
  console.log('after decrypt', session);
  if (!session) {
    return null;
  }

  // Double check
  if (getEpoch() >= session.expiresAt) {
    console.log('session was expired');
    return null;
  }

  return await verifyDbSession(session.id, session.secret);
}

async function verifyDbSession(sessionId, secret) {
  const session = await db.query.sessionsTable.findFirst({
    where: eq(sessionsTable.id, sessionId) 
  });
  console.log(session, 'from db');

  if (!session) return null;

  if (getEpoch() >= session.expiresAt) {
    return null;
  }

  console.log(session.secretHash, secret);
  // Need to make naming more consistent
  if (!safeSecretEqual(session.secretHash, secret)) {
    return null;
  }

  return session;
}
