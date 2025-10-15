import db from "@/lib/db";
import { favouriteAffirmationsTable, affirmationsTable } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { getUser } from "@/lib/dal";
import { redirect } from "next/navigation";
import SavedAffirmationsClient from "../components/SavedAffirmations";

/* The saved affirmations page which loads the client component */
export default async function SavedAffirmationsPage() {
  const user = await getUser();
  if (!user) redirect("/login");

  // Retrieve user's saved affirmations
  const savedAffirmations = await db
    .select({
      id: affirmationsTable.id,
      text: affirmationsTable.text,
      dateAdded: favouriteAffirmationsTable.dateAdded,
    })
    .from(favouriteAffirmationsTable)
    .innerJoin(
      affirmationsTable,
      eq(favouriteAffirmationsTable.affirmationId, affirmationsTable.id)
    )
    .where(eq(favouriteAffirmationsTable.userId, user.id))
    .orderBy(favouriteAffirmationsTable.dateAdded);

  // Pass data to the client component
  return (
    <SavedAffirmationsClient
      initialAffirmations={savedAffirmations.map((a) => ({
        id: Number(a.id),
        text: a.text ?? "",
        dateAdded: a.dateAdded?.toISOString() ?? "", 
      }))}
    />
  );
}
