import { NextResponse } from "next/server";

import db from "@/lib/db";
import { affirmationsTable, favouriteAffirmationsTable } from "@/lib/schema";
import { eq, and } from "drizzle-orm";
import { getUser } from "@/lib/dal";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { text } = await req.json();

  // Check if affirmation already exists
  const [affirmation] = await db.select().from(affirmationsTable).where(eq(affirmationsTable.text, text));

  let affirmationId: number;

  if (!affirmation) {
    const inserted = await db
      .insert(affirmationsTable)
      .values({ text })
      .returning({ id: affirmationsTable.id });
    affirmationId = inserted[0].id;
  } else {
    affirmationId = affirmation.id;
  }

  await db
    .insert(favouriteAffirmationsTable)
    .values({ affirmationId, userId: user.id });

  return NextResponse.json({ message: 'Affirmation saved!' });
}

//delete the 
export async function DELETE(req: Request) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { text } = await req.json();

  const [affirmation] = await db
    .select()
    .from(affirmationsTable)
    .where(eq(affirmationsTable.text, text));

  if (affirmation) {
    await db
      .delete(favouriteAffirmationsTable)
      .where(
        and(
          eq(favouriteAffirmationsTable.userId, user.id),
          eq(favouriteAffirmationsTable.affirmationId, affirmation.id)
        )
      );
  }

  return NextResponse.json({ message: 'Affirmation removed!' });
}
