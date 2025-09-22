import { NextRequest, NextResponse } from "next/server";

import db from "@/lib/db";
import { journalsTable } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { getUser } from "@/lib/dal";

export async function GET(req: NextRequest) {
  const user = await getUser();
  if(!user) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const rows = await db.query.journalsTable.findMany({
    where: eq(journalsTable.userId, user.id),
    orderBy: (journals, { desc }) => [desc(journalsTable.createdAt)],
  });

  return NextResponse.json(rows);
}

export async function PUT(req: NextRequest) {
    const user = await getUser();
    if(!user) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    if (req.headers.get("content-type") !== "application/json") {
        return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
    }

    try {
        const body = await req.json();
        const { id, title, content } = body;

        console.log("ID: " + id);

        const [updatedJournal] = await db
            .update(journalsTable)
            .set({
                title: title,
                text: content,
            })
            .where(eq(journalsTable.id, id))
            .returning();
        
        return NextResponse.json({ success: true, entry: updatedJournal });
    } catch (err: unknown) {
      // Log full error details
      if(err instanceof Error){
        console.error(
          "Error updating journal entry:",
          err.message,
        );
        return NextResponse.json(
          {
            error: "Failed to update journal entry",
            detail: err.message || err,
          },
          { status: 500 },
        );

      }
      console.error("Unknown error:", err);
      return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
    }
}

// NOTE: Vulnerable to csrf attacks
export async function POST(req: NextRequest) {
  // TODO: Check CORS headers.

  if (req.headers.get("content-type") !== "application/json") {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  const user = await getUser();
  if(!user) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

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
  } catch (err: unknown) {
    // Log full error details
    if(err instanceof Error){
      console.error(
        "Error saving journal entry:",
        err.message,
      );
      return NextResponse.json(
      {
        error: "Failed to save journal entry",
        detail: err.message || err,
      },
      { status: 500 },
      );
    }
    console.error("Unknown error:", err);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest){
  const user = await getUser();
  if(!user) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (req.headers.get("content-type") !== "application/json") {
      return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  try{
    const body = await req.json();
    const { id } = body;
    const deleted = await db.delete(journalsTable)
      .where(eq(journalsTable.id, id))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json({ error: "Entry not found" }, { status: 404 });
    }

    return NextResponse.json({success: true});
  } catch (err: unknown) {
    if(err instanceof Error){
      console.error(
        "Error deleting journal entry:",
        err.message,
      );
      return NextResponse.json(
        {
          error: "Failed to delete journal entry",
          detail: err.message || err,
        },
        { status: 500 },
      );

    }
    console.error("Unknown error:", err);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}
