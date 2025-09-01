import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";

import { decryptToken } from "@/lib/token";
import { verifyToken } from "@/lib/session";

import { eq } from "drizzle-orm";
import db from "@/lib/db";
import { usersTable, sessionsTable } from "@/lib/schema";
import { redirect } from "next/navigation";

// Use react cache to avoid re-checking during a single render pass
export const verifySession = cache(
  async (): Promise<undefined | typeof sessionsTable.$inferSelect> => {
    // 1. Get cookie
    const cookie = (await cookies()).get("session")?.value;

    // 2. Verify session token
    const token = await decryptToken(cookie);
    if (!token) return undefined;

    // 3. Verify token is backed in database
    return await verifyToken(token);
  },
);

export const getUser = cache(
  async (): Promise<undefined | typeof usersTable.$inferSelect> => {
    const session = await verifySession();
    if (!session) return undefined;

    return db.query.usersTable.findFirst({
      where: eq(usersTable.id, session.userId),
    });
  },
);

// Gets details or redirects to /login or /details. Use this when a user is required to have details.
export const getDetails = cache(
  async (): Promise<typeof usersTable.$inferSelect> => {
    const user = await getUser();
    if (!user) redirect("/details");

    if (!user.initComplete) redirect("/details");

    return user;
  },
);
