"use server";

import { getUser } from "@/lib/dal";
import ClientMoodChart from "./ClientMoodChart";

import db from "@/lib/db";
import { checkInsTable } from "@/lib/schema";
import { gte, eq, and } from "drizzle-orm";

export default async function ServerMoodChart() {
  const user = await getUser();
  if (user == null) return;

  const now = new Date();
  const thirtyDaysAgo = new Date(new Date().setDate(now.getDate() - 30));

  const checkins = await db.query.checkInsTable.findMany({
    where: and(
      eq(checkInsTable.userId, user.id),
      gte(checkInsTable.date, thirtyDaysAgo),
    ),
  });

  const data = checkins.map((v) => ({ date: v.date, value: v.mood }));

  // Note: looks bland when totally empty.

  return <ClientMoodChart data={data} />;
}
