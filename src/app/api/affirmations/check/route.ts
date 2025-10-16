import db from "@/lib/db";
import { favouriteAffirmationsTable, affirmationsTable } from "@/lib/schema";
import { getUser } from "@/lib/dal";
import { eq, and } from "drizzle-orm";
import { NextResponse } from "next/server";

/* API endpoint to check if user has saved the current affirmation */
export async function GET(req: Request) {
  const user = await getUser();
  if (!user) {
    return NextResponse.json({ saved: false }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const text = searchParams.get("text");

  if (!text) {
    return NextResponse.json({ error: "No text provided" }, { status: 400 });
  }

  // Check if the affirmation is in user's saved list
  const result = await db
    .select()
    .from(favouriteAffirmationsTable)
    .innerJoin(
      affirmationsTable,
      eq(favouriteAffirmationsTable.affirmationId, affirmationsTable.id)
    )
    .where(
      and(
        eq(favouriteAffirmationsTable.userId, user.id),
        eq(affirmationsTable.text, text)
      )
    );

  const saved = result.length > 0;

  return NextResponse.json({ saved });
}
