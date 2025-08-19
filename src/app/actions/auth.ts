'use server'

import pool from '@/db';
import { redirect } from 'next/navigation'
import { SignupFormScheme, FormState } from '@/app/lib/definitions';
import * as argon2 from 'argon2';

import { createSession, updateSession, deleteSession } from '@/app/lib/session';

// TODO: only make this available if not logged in
export async function signup(state: FormState, formData: FormData) {
  const validatedFields = SignupFormScheme.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) { 
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { email, password } = validatedFields.data;
  const hashedPassword = await argon2.hash(password);

  let queryText = `
    INSERT INTO account (email, password) VALUES ($1, $2)
    ON CONFLICT (email) DO NOTHING
    RETURNING (account_id);
  `;
  let account_id: number | undefined;

  const client = await pool.connect();
  try {
    const res = await client.query(queryText, [email, hashedPassword]);
    if (res.rowCount == 0) {
      // The account with that username already exists.
      return {message: 'email already in use'};
    } else {
      account_id = res.rows[0].account_id;
    }
  } catch (err) {
    return {message: 'unexpected error'};
  } finally {
    client.release();
  }

  await createSession(account_id);
  
  redirect('/');
} 

// TODO: only make this available if not logged in
export async function login(state: FormState, formData: FormData) {
    let email = formData.get('email');
    let unverified_password = formData.get('password');

    let account_id: number | undefined;
    
    let queryText = 'SELECT * FROM account WHERE email=$1';
    const client = await pool.connect();
    try {
      const res = await client.query(queryText, [email]);
      if (res.rowCount == 0) {
        return {message: 'invalid username and password'};
      }

      // assert len(res.rows) == 1
      let account = res.rows[0];

      if (!await argon2.verify(account.password, unverified_password)) {
        return {message: 'invalid username and password'};
      }

      // The password matches. 
      account_id = account.account_id;
    } catch (err) {
      return {message: 'unexpected error'};
    } finally {
      client.release();
    }

    await createSession(account_id);

    redirect('/');
}

// TODO: create a route for this
export async function logout() {
  await deleteSession();  
  redirect("/login");
}
