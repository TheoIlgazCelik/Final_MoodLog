import "server-only";

import { sendMail } from "@/lib/mailer";

import db from "@/lib/db";
import { oneTimePasswordsTable } from "@/lib/schema";

import { sql, gt, and, eq, count } from "drizzle-orm";

import * as crypto from "crypto";
import * as argon2 from "argon2";

// Number of digits in a OTP
const OTP_DIGITS = 8;

// How long each OTP lasts
const OTP_SHELF_LIFE = 3 * 60; // 3 minutes

const MAX_OTP_PER_EMAIL = 10;

// The application name to display in each OTP message.
const APP = "Mood Log";
// The subject of each email.
const SUBJECT = "One Time Password";

function getEpoch(): number {
  return Math.round(new Date().getTime() / 1000);
}

function getCode(): string {
  const min = 10 ** (OTP_DIGITS - 1);
  const max = 10 ** OTP_DIGITS;
  return crypto.randomInt(min, max).toString();
}

// Create a One Time Password
// This function should be rate-limited to avoid spam
export async function createOTP(email: string): Promise<void> {
  const code = getCode();
  const hashedCode = await argon2.hash(code);

  const now = getEpoch();
  const expiresAt = now + OTP_SHELF_LIFE;

  await db.transaction(
    async (tx) => {
      const [{ count: otpCount }] = await tx
        .select({ count: count() })
        .from(oneTimePasswordsTable)
        .where(
          and(
            eq(oneTimePasswordsTable.email, email),
            gt(oneTimePasswordsTable.expiresAt, now),
            eq(oneTimePasswordsTable.used, false),
          ),
        )
        .limit(MAX_OTP_PER_EMAIL);

      if (otpCount >= MAX_OTP_PER_EMAIL) {
        return;
      }

      await tx.insert(oneTimePasswordsTable).values({
        email: email,
        hashedCode: hashedCode,
        expiresAt: expiresAt,
      });
    },
    {
      isolationLevel: "serializable",
    },
  );
  await sendMail(email, SUBJECT, text(APP, code), html(APP, code));
}

// Verifies that an OTP is correct.
// Then needs to call getOrCreate user
export async function verifyOTP(email: string, code: string) {
  // one time passwords that exist for that email.
  const otps = await db.query.oneTimePasswordsTable.findMany({
    where: and(
      eq(oneTimePasswordsTable.email, email),
      eq(oneTimePasswordsTable.used, false),
      gt(oneTimePasswordsTable.expiresAt, sql`extract(epoch from now())`),
    ),
  });

  // Find the otp that matches the code
  const otp = otps.find((p) => argon2.verify(p.hashedCode, code));
  if (otp === undefined) {
    return false;
  }

  // Set the otp as being used
  const rows = await db
    .update(oneTimePasswordsTable)
    .set({ used: true })
    .where(
      and(
        eq(oneTimePasswordsTable.id, otp.id),
        eq(oneTimePasswordsTable.used, false),
      ),
    )
    .returning();

  return rows.length === 1;
}

/** HTML Text Body */
function html(app: string, code: string): string {
  return `
    <body>
      <p>Sign into ${app}</p>
      <p>Your one time password is ${code}</p>
    </body>  
  `;
}

/** Email Text body (fallback for email clients that don't render HTML, e.g. feature phones) */
function text(app: string, code: string): string {
  return `Sign in to ${app}\nYour one time password is: ${code}`;
}

export { OTP_DIGITS };
