import { NextResponse, NextRequest } from 'next/server';

import { cookies } from 'next/headers';
import { decrypt } from '@/lib/session-cookie';

const publicRoutes = ['/login', '/'];

// Optimistic sesssion check. (Does not check if session exists in backend)
// Needs to run on edge runtime.

export default async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isPublicRoute = publicRoutes.includes(path);
  const isProtectedRoute = !isPublicRoute;

  const cookie = (await cookies()).get('session')?.value;
  const session = await decrypt(cookie);

  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL('/login', req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
