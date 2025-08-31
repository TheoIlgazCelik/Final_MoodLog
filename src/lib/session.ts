import "server-only";

// Might want to move some of this into
// session-cookie so that there is support for edgeRuntime

import { cookies } from "next/headers";

import { encryptToken, decryptToken, TokenPayload } from "@/lib/token";

import * as crypto from "crypto";

import db from "@/lib/db";
import { sessionsTable } from "@/lib/schema";
import { eq } from "drizzle-orm";

const sessionTimeoutSeconds = 60 * 60 * 24 * 7; // 1 week

// create a session (token + session)
export async function initSession(userId: number): Promise<void> {
  const expiresAt = getEpoch() + sessionTimeoutSeconds;
  const secret = secureRandomString();
  const secretHash = hashSecret(secret);

  // Create the database session
  const [{ id: sessionId }] = await db
    .insert(sessionsTable)
    .values({
      userId: userId,
      secretHash: secretHash,
      expiresAt: expiresAt,
    })
    .returning({
      id: sessionsTable.id,
    });

  // Encrypt and store the session data
  const session = await encryptToken({
    id: sessionId,
    secret: secret,
    expiresAt: expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set("session", session, {
    httpOnly: true,
    secure: true,
    maxAge: sessionTimeoutSeconds,
    sameSite: "lax",
    path: "/",
  });
}

// Delete session (token + session)
export async function terminateSession() {
  // Get cookie
  const cookieStore = await cookies();
  const cookie = cookieStore.get("session")?.value;

  // Delete cookie
  cookieStore.delete("session");

  // Get token
  const token = await decryptToken(cookie);
  if (!token) return;

  // Delete session
  await db.delete(sessionsTable).where(eq(sessionsTable.id, token.id));
}

// Verify token is backed in database
// NOTE: Can't be in src/lib/tokens.ts since that requires edge runtime
export async function verifyToken(
  token: TokenPayload,
): Promise<undefined | typeof sessionsTable.$inferSelect> {
  // current timestamp
  const now = getEpoch();

  // session in database with the given id
  const session = await db.query.sessionsTable.findFirst({
    where: eq(sessionsTable.id, token.id),
  });

  // If session didn't exist or was expired
  if (!session || now >= session.expiresAt) return undefined;

  // If the secret is incorrect
  if (!safeSecretEqual(session.secretHash, token.secret)) {
    return undefined;
  }

  return session;
}

// HELPER FUNCTIONS

export function getEpoch() {
  return Math.round(new Date().getTime() / 1000);
}

function secureRandomString(): string {
  // Should have 100+ bits of entropy
  return crypto.randomBytes(16).toString("base64");
}

function hashSecret(secret: string): string {
  const hash = crypto.createHash("sha256");
  const digest = hash.update(secret).digest("base64");

  return digest;
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
}

function safeSecretEqual(secretHash: string, secret: string): boolean {
  return safeEqual(secretHash, hashSecret(secret));
}
