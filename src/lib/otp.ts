import 'server-only';

import { sendMail } from '@/lib/mailer';

import db from '@/lib/db';
import { oneTimePasswordsTable } from '@/lib/schema';

import { sql, gt, and, eq } from 'drizzle-orm';

import * as crypto from 'crypto';
import * as argon2 from 'argon2';

// Number of digits in a OTP
const OTP_DIGITS = 8;

// How long each OTP lasts
const OTP_SHELF_LIFE = 3 * 60; // 3 minutes

// The application name to display in each OTP message.
const APP = 'Mood Log';
// The subject of each email.
const SUBJECT = 'One Time Password'; 

function getEpoch() : number {
  return Math.round(new Date().getTime() / 1000);
}

function getCode() : string {
  const min = 10 ** (OTP_DIGITS - 1);
  const max = 10 ** OTP_DIGITS;
  return crypto.randomInt(min, max).toString();
}

// Create a One Time Password
// This function should be rate-limited to avoid spam
export async function createOTP(email: string): void {  
  const code = getCode();

  const otp: typeof oneTimePasswordsTable.$inferInsert = {
    email: email,
    hashedSecret: await argon2.hash(code),
  };

  try {
    await db.insert(oneTimePasswordsTable).values(otp);
    await sendMail(email, SUBJECT, text(APP, code), html(APP, code));
  } catch (err) {
    throw err; // for traceback
  } 
}

// Verifies that an OTP is correct. 
// Then needs to call getOrCreate user
export async function verifyOTP(email: string, code: string) {
  try {
    // Find unused one time passwords for the email
    const otps = await db.query.oneTimePasswordsTable.findMany({
      where: and(
        eq(oneTimePasswordsTable.email, email),
        eq(oneTimePasswordsTable.used, false),
        gt(
          sql`${oneTimePasswordsTable.createdAt} + ${OTP_SHELF_LIFE}`,
          sql`extract(epoch from now())`
        )
      ),
    });

    for (const otp of otps) {
      // Verify that the hashedSecret matches the code
      if (argon2.verify(otp.hashedSecret, code)) {
        // Set the code as used
        await db.update(oneTimePasswordsTable)
                .set({ used: true })
                .where(eq(oneTimePasswordsTable.id, otp.id));
        return true;
      }
    }
    
  } catch(err) {
    console.log(err);
  }

  // Could not find a valid OTP for (email, code)
  return false;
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

