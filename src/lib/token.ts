import "server-only";

// NOTE: This is used in middleware so all imports must have edge runtime.
import { SignJWT, jwtVerify } from "jose";
import { z } from "zod";

const secretKey = process.env.SESSION_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

export async function encryptToken(payload: TokenPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(payload.expiresAt)
    .sign(encodedKey);
}

export async function decryptToken(
  session: string | undefined = "",
): Promise<null | TokenPayload> {
  let payload;
  try {
    ({ payload } = await jwtVerify(session, encodedKey, {
      algorithms: ["HS256"],
    }));
  } catch {
    return null;
  }

  const result = TokenPayloadschema.safeParse({
    id: payload?.id,
    secret: payload?.secret,
    expiresAt: payload?.expiresAt,
  });

  if (!result.success) {
    return null;
  }

  return result.data;
}

export const TokenPayloadschema = z.object({
  id: z.int(),
  secret: z.string(),
  expiresAt: z.int(), // No need to refine this, jwtVerify should take care of it.
});

export type TokenPayload = z.infer<typeof TokenPayloadschema>;
