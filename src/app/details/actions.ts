"use server";

import { redirect } from "next/navigation";

import { z } from "zod";

import { getUser } from "@/lib/dal";

import { eq } from "drizzle-orm";
import db from "@/lib/db";
import { usersTable, hobbiesTable } from "@/lib/schema";

export async function updateDetails(
  state: UpdateDetailsState,
  form: FormData,
): Promise<UpdateDetailsState> {
  const user = await getUser();
  if (!user) redirect("/login");

  const result = DetailsSchema.safeParse({
    firstName: form.get("firstName"),
    lastName: form.get("lastName"),
    hobbies: form.getAll("hobbies[]").map((h) => h || null),
  });

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  await updateUserDetails(user, result.data);

  // redirect("/");
  return null;
}

async function updateUserDetails(
  user: typeof usersTable.$inferSelect,
  details: Details,
) {
  await db
    .update(usersTable)
    .set({
      firstName: details.firstName,
      lastName: details.lastName,
    })
    .where(eq(usersTable.id, user.id));

  if (details.hobbies) {
    const hobbiesExists = await db.query.hobbiesTable.findFirst({
      where: eq(hobbiesTable.userId, user.id),
    })

    if(hobbiesExists){
      await db
        .update(hobbiesTable)
        .set({
          hobby1: details.hobbies[0] ?? null,
          hobby2: details.hobbies[1] ?? null,
          hobby3: details.hobbies[2] ?? null,
          hobby4: details.hobbies[3] ?? null,
          hobby5: details.hobbies[4] ?? null,
        })
        .where(eq(hobbiesTable.userId, user.id));
    } else {
      await db.insert(hobbiesTable).values({
        hobby1: details.hobbies[0] ?? null,
        hobby2: details.hobbies[1] ?? null,
        hobby3: details.hobbies[2] ?? null,
        hobby4: details.hobbies[3] ?? null,
        hobby5: details.hobbies[4] ?? null,
        userId: user.id,
      })
    }
    
}

}

const DetailsSchema = z.object({
  firstName: z.string().min(1, ""),
  lastName: z.string().min(1, ""),
  hobbies: z.array(z.string().nullable()).max(5).optional(),
});

type Details = z.infer<typeof DetailsSchema>;

type UpdateDetailsState =
  | {
      errors: z.core.$ZodFlattenedError<
        (typeof DetailsSchema)["shape"]
      >["fieldErrors"];
    }
  | null
  | undefined;
