import { NextRequest, NextResponse } from "next/server";

import db from "@/lib/db";
import { journalsTable } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { getUser } from "@/lib/dal";

export async function GET(req: NextRequest) {
  const user = await getUser();
  if (!user) return; // TODO: error 403 denied

  const rows = await db.query.journalsTable.findMany({
    where: eq(journalsTable.id, user.id),
    orderBy: (journals, { desc }) => [desc(journalsTable.createdAt)],
  });

  return NextResponse.json(rows);
}

// NOTE: Vulnerable to csrf attacks
export async function POST(req: NextRequest) {
  // TODO: Check CORS headers.

  if (req.headers.get("content-type") !== "application/json") {
    return; // Return some kind of error.
  }

  const user = await getUser();
  if (!user) return; // TODO: error 403

  try {
    const body = await req.json();
    // NOTE: no validations of JSON
    const { title, content } = body;

    const [insertedJournal] = await db
      .insert(journalsTable)
      .values({
        userId: user.id,
        title: title,
        text: content,
      })
      .returning();

    return NextResponse.json({ success: true, entry: insertedJournal });
  } catch (err: any) {
    // Log full error details
    console.error(
      "Error saving journal entry:",
      err.message,
      err.detail,
      err.code,
    );
    return NextResponse.json(
      {
        error: "Failed to save journal entry",
        detail: err.message || err,
      },
      { status: 500 },
    );
  }
}
