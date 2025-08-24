import 'server-only';

// One Time Passwords
// Signup
//   Multiform
//     Email
//     First name + Last name
//     Request OTP and submit
//   Submit as single form
// Login 
//   Email Request OTP

import { sendMail } from '@/lib/mailer';
import { pool } from '@/lib/db';

import * as crypto from 'crypto';
import * as argon2 from 'argon2';

// Number of digits in a OTP
const OTP_DIGITS = 8;

// How long each OTP lasts
const OTP_SHELF_LIFE = 3 * 60; // 3 minutes

const APP = 'Mood Log';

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
  const hashed_secret = await argon2.hash(code);

  const created_at = getEpoch();

  // Needs to be insert
  const queryText = `
INSERT INTO otps (email, hashed_secret, created_at)
VALUES ($1, $2, $3);`;

  const client = await pool.connect();
  try {
    const res = await client.query(queryText, [email, hashed_secret, created_at]);
    console.log('53', res);

    if (res.rowCount === 0) {
      return;
    }
   
    // TODO: send mail
    // console.log("code is", code);
    // console.log(text(APP, code));
    // console.log(html(APP, code));
    sendMail(email, 'One Time Password', text(APP, code), html(APP, code));
  } catch (err) {
    console.log('65', err);
  } finally {
    client.release();
  }
}

// Verifies that an OTP is correct. 
// Then needs to call getOrCreate user
export async function verifyOTP(email: string, code: string) {
  console.log('74', email, code);
  
  // TODO: tmp hardcoded value
  const getQueryText = `SELECT * FROM otps WHERE email=$1 AND used=false AND created_at + $2::int > $3::int`;

  const access_time = getEpoch();

  const client = await pool.connect();
  try {
    const res = await client.query(getQueryText, [email, OTP_SHELF_LIFE, access_time]);
    for (const row of res.rows) {
      if (await argon2.verify(row.hashed_secret, code)) {
        const setUsedQueryText = "UPDATE otps SET used=true WHERE id=$1;";
        await client.query(setUsedQueryText, [row.id]);
        return true; 
      }     
    }
  } finally {
    client.release();
  }

  // OTP was not valid
  return false;
}

// Entirely worthless
// // Creates/updates a OneTimePassword
// export async function createOrUpdateOTP(user: User) : void {    
//   let secret = crypto.randomInt(10 ** (OTP_DIGITS-1), 10 ** OTP_DIGITS).toString();
//   let hashed_secret = await argon2.hash(secret);

//   // unix seconds since epoch
//   let seconds = Math.round(new Date().getTime() / 1000);

//   // Time remaining is
//   // otps.created_at + $4 - EXCLUDED.created_at 
  
//   // WHERE EXCLUDED.created_at > otps.created_at + $4

//   // Get or create/update
//   const querytText = `
// WITH upsert AS (
//   INSERT INTO otps (email, hashed_secret, created_at)
//   VALUES ($1, $2, $3) 
//   ON CONFLICT (email)
//   DO UPDATE SET
//     hashed_secret = EXCLUDED.hashed_secret,
//     created_at    = EXCLUDED.created_at,
//     attemps_used  = 0
//   WHERE otps.created_at + $4 - EXCLUDED.created_at > $5
//   RETURNING *
// )
// SELECT * FROM UPSERT
// UNION
// SELECT * FROM otps
// WHERE email = '$1' AND NOT EXISTS (SELECT 1 from upsert);`;

//   const client = await pool.connect();
//   try {
//     const res = await client.query(queryText, [user.email, hashed_secret, seconds, OTP_REFRESH]);

//     if (res.rowCount !== 1) {
//       throw new Error("Expected 1 row");
//     }

//     const row = res.rows[0];

//   } catch (err) {
//     console.log(err);
//   } finally {
//     client.release();
//   }

// }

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

