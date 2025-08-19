import 'server-only';

import pool from '@/db';
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers';
import { decrypt } from '@/app/lib/session';
import { cache } from 'react'; // is this correct?

const verifySession = cache(async () => {
  const cookie = (await cookies()).get('session')?.value;
  const session = await decrypt(cookie);

  if (!session?.account_id) {
    return null;
  }

  return session.account_id;
});

export const getAccount = cache(async () => {
  const account_id = await verifySession();
  if (!account_id) return null;

  const queryText = 'SELECT * FROM account WHERE account_id=$1';
  const client = await pool.connect();
  try {
    const res = await client.query(queryText, [account_id]);
    if (res.rowCount == 0) {
      return null;
    }
    // assert res.rowCount == 1;
    
    // Might want to wrap this using a (Data Transfer Object)
    return res.rows[0];
  } catch (err) {
    return null;
  } finally {
    client.release();
  }
});
