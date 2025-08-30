import 'server-only';

import { SignJWT, jwtVerify } from 'jose';

const secretKey = process.env.SESSION_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

// Matches the timeout given by 
const sessionTimeoutString = '7d';

// Encrypt cookie
export async function encrypt(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(sessionTimeoutString)
    .sign(encodedKey);
}

// Decrypt cookie
export async function decrypt(session: string | undefined='') {
  try {
    const { payload } = await jwtVerify(session, encodedKey, {
      algorithms: ['HS256'],
    });
    return payload;
  } catch (err) {
    return null;
  }
}
