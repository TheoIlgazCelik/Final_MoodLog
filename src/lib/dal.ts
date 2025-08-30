import 'server-only';

import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { cache } from 'react'; 

import { verifyCookieSession } from '@/lib/session';

import { eq } from 'drizzle-orm';
import db from '@/lib/db';
import { sessionsTable, usersTable } from '@/lib/schema'; 


// Use react cache to avoid re-checking during a single render pass
export const verifySession = cache(async () => {
  const cookie = (await cookies()).get('session')?.value;  
  const session = await verifyCookieSession(cookie);

  if (session == null) {
    return null;
  } 

  return session;
});

export const getUser = cache(async () => {
  const session = await verifySession();
  if (!session) return null;

  try {
    return db.query.usersTable.findFirst({
      where: eq(usersTable.id, session.userId),
    });
  } catch (err) {
    console.log(err);
    return null;
  }
});
