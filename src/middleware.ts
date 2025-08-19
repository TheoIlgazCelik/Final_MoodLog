import { NextRequest, NextResponse } from 'next/server';
import { decrypt } from '@/app/lib/session';
import { cookies } from 'next/headers';

// Routes requiring authentication
const protectedRoutes = [];
// Public routes available without authentication
const publicRoutes = ['/', '/auth/signup', '/auth/login'];

export default async function middleware(req: NextRequest) {
  // Check if current route is public or protected
  const path = req.nextUrl.pathname;
  const isProtectedRoute = protectedRoutes.includes(path);
  const isPublicRoute = publicRoutes.includes(path);

  // Decrypt session data
  const cookie = (await cookies()).get('session')?.value;
  const session = await decrypt(cookie);

  // redirect to /auth/login if not authenticated
  if (isProtectedRoute && !session?.account_id) {
    return NextResponse.redirect(new URL('/auth/login', req.nextUrl));
  }

  // // Redirect
  // if (isPublicRoute && session?.account_id && !req.nextUrl.pathname.startsWith('/')) {
  //   return NextResponse.redirect(new URL('/', req.nextUrl));
  // }
}

// Routes Middleware should not run on
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};
