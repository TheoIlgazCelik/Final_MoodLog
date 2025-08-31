"use server";

import { redirect } from "next/navigation";

import { z } from "zod";

import { getUser } from "@/lib/dal";

import { eq } from "drizzle-orm";
import db from "@/lib/db";
import { usersTable } from "@/lib/schema";

export async function updateDetails(
  state: UpdateDetailsState,
  form: FormData,
): Promise<UpdateDetailsState> {
  const user = await getUser();
  if (!user) redirect("/login");

  const result = DetailsSchema.safeParse({
    firstName: form.get("firstName"),
    lastName: form.get("lastName"),
  });

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  await updateUserDetails(user, result.data);

  redirect("/");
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
}

const DetailsSchema = z.object({
  firstName: z.string().min(1, ""),
  lastName: z.string().min(1, ""),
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
