import db from "@/lib/db";
import { favouriteAffirmationsTable, affirmationsTable } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { getUser } from "@/lib/dal";
import { redirect } from "next/navigation";
import SavedAffirmationsClient from "../components/SavedAffirmations";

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
  return <SavedAffirmationsClient initialAffirmations={savedAffirmations} />;
}


// import db from "@/lib/db"; // adjust import path to your drizzle config
// import { favouriteAffirmationsTable, affirmationsTable } from "@/lib/schema";
// import { eq } from "drizzle-orm";
// import { getUser } from "@/lib/dal";
// import Link from "next/link";
// import Image from "next/image";
// import styles from "./SavedAffirmations.module.css";
// import { redirect } from "next/navigation";

// /* Page for the user to view their saved affirmations */
// export default async function SavedAffirmationsPage() {
//   const user = await getUser();

//   if (!user) {
//     redirect("/login");
//   }

//   // Retrieve the users saved affirmations from the db
//   const savedAffirmations = await db
//     .select({
//       id: affirmationsTable.id,
//       text: affirmationsTable.text,
//       dateAdded: favouriteAffirmationsTable.dateAdded,
//     })
//     .from(favouriteAffirmationsTable)
//     .innerJoin(
//       affirmationsTable,
//       eq(favouriteAffirmationsTable.affirmationId, affirmationsTable.id)
//     )
//     .where(eq(favouriteAffirmationsTable.userId, user.id))
//     .orderBy(favouriteAffirmationsTable.dateAdded);

  
//   return (
//     <main className={styles.profileBox}>
//       <h1 className={styles.profileHeader}>Your Saved Affirmations</h1>

//       {savedAffirmations.length === 0 ? (
//         <p>You haven’t saved any affirmations yet.</p>
//       ) : (
//         <ul>
//           {savedAffirmations.map((a) => (
//             <li key={a.id}>
//               <div className={styles.affirmationWrapper}>
//                 <p>{a.text}</p>
//                 <p className={styles.savedDate}>
//                   Saved on {new Date(a.dateAdded).toLocaleDateString()}
//                 </p>
//                 <Image
//                   src="/delete.png"
//                   alt="del"
//                   width={20}
//                   height={20}
//                   className={styles.deleteButton}
//                   onClick={() => deleteAffirmation()}
//                 />
//               </div>
//             </li>
//           ))}
//         </ul>
//       )}

//       <div className={styles.editButton}>
//         <Link href="/details">← Back to profile</Link>
//       </div>
//     </main>
//   );
// }
