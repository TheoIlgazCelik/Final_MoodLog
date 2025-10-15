import { NextRequest, NextResponse } from "next/server";

import { decryptToken } from "@/lib/token";
import { cookies } from "next/headers";

const publicRoutes = ["/login", "/", "/signup", "/user-manual.html"];

// Optimistic sesssion check. (Does not check if session exists in backend)
// Needs to run on edge runtime.

export default async function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isPublicRoute = publicRoutes.includes(path);
  const isProtectedRoute = !isPublicRoute;

  const cookie = (await cookies()).get("session")?.value;
  const session = await decryptToken(cookie);

  if (isProtectedRoute && !session) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|.*\\.png$|.*\\.svg$|.*\.css$).*)",
  ],
};
