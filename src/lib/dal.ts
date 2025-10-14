import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";

import { decryptToken } from "@/lib/token";
import { verifyToken } from "@/lib/session";

import { desc, and, eq } from "drizzle-orm";
import db from "@/lib/db";
import {
  usersTable,
  sessionsTable,
  goalsTable,
  checkInsTable,
  hobbiesTable,
} from "@/lib/schema";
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

export const getHobbies = cache(
  async (): Promise<undefined | typeof hobbiesTable.$inferSelect> => {
    const user = await getUser();
    if(!user) redirect("/details");
    
    return db.query.hobbiesTable.findFirst({
      where: eq(hobbiesTable.userId, user.id)
    })
  },
)

export const getGoalStreak = cache(
  (user: typeof usersTable.$inferSelect): StreakInfo => {
    let currentStreak = 0;
    let currentStreakStarted = null;

    if (
      user.currentGoalStreakStarted != null &&
      !isGoalStreakExpired(user.goalStreakLastUpdate)
    ) {
      currentStreak = user.currentGoalStreak;
      currentStreakStarted = user.currentGoalStreakStarted;
    }

    return {
      currentStreak: currentStreak,
      currentStreakStarted: currentStreakStarted,
      longestStreak: user.longestGoalStreak,
    };
  },
);

/*If the current streak is expired. Determined by when it was last updated. */
export function isGoalStreakExpired(streakLastUpdated: null | Date): boolean {
  if (streakLastUpdated == null) {
    return true;
  }

  const now = new Date();
  const timeDelta = now.getTime() - streakLastUpdated.getTime();
  const hoursDelta = timeDelta / (60 * 60 * 1000);

  return hoursDelta > 24;
}

type StreakInfo = {
  currentStreak: number;
  currentStreakStarted: null | Date;
  longestStreak: number;
};

export const getMostRecentGoal = cache(
  async (userId: number): Promise<typeof goalsTable.$inferSelect | null> => {
    const rows = await db
      .select()
      .from(goalsTable)
      .where(eq(goalsTable.userId, userId))
      .orderBy(desc(goalsTable.createdAt))
      .limit(1);

    if (rows.length === 0) {
      return null;
    }

    return rows[0];
  },
);
/*goal gets deleted  */
export const deleteDailyGoal = cache(
  async (goalId: number): Promise<void> => {
    await db.delete(goalsTable).where(eq(goalsTable.id, goalId));
  }
);
/*gets the most recent goal and checks to ensure it was created today.*/
export const getDailyGoal = cache(
  async (userId: number): Promise<typeof goalsTable.$inferSelect | null> => {
    const mostRecentGoal = await getMostRecentGoal(userId);
    if (mostRecentGoal == null) return null;

    const now = new Date();
    const then = mostRecentGoal.createdAt;

    if (
      now.getDay() === then.getDay() &&
      now.getMonth() === then.getMonth() &&
      now.getFullYear() === then.getFullYear()
    ) {
      return mostRecentGoal;
    }

    return null;
  },
);

export const getCheckinOfDay = cache(
  async (
    userId: number,
    date: Date,
  ): Promise<typeof checkInsTable.$inferSelect | null> => {
    const result = await db.query.checkInsTable.findFirst({
      where: and(
        eq(checkInsTable.date, date),
        eq(checkInsTable.userId, userId),
      ),
    });

    if (result == null) return null;
    return result;
  },
);

export const hasCheckedInToday = cache(async (userId: number) => {
  const today = new Date();
  today.setHours(0,0,0,0);
  const result = await db
    .select()
    .from(checkInsTable)
    .where(and(eq(checkInsTable.userId, userId), eq(checkInsTable.date, today)))
    .limit(1);
  return result.length > 0;
});
