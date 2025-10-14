"use server";

import { redirect } from "next/navigation";

import { z } from "zod";

import { getUser } from "@/lib/dal";

import { ConsoleLogWriter, eq } from "drizzle-orm";
import db from "@/lib/db";
import { usersTable, hobbiesTable } from "@/lib/schema";

import * as argon2 from "argon2";

export async function updateDetails(
  state: UpdateDetailsState,
  form: FormData,
): Promise<UpdateDetailsState> {
  const user = await getUser();
  if (!user) redirect("/login");

  const result = DetailsSchema.safeParse({
    firstName: form.get("firstName") ?? "",
    lastName: form.get("lastName") ?? "",
    hobbies: form.getAll("hobbies[]").map((h) => h || null),
    password: form.get("password") ?? "",
    oldPassword: form.get("oldPassword") ?? "",
  });

  if (!result.success) {
    console.log("error here1")
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  const updateResult = await updateUserDetails(user, result.data);
  if(updateResult?.errors) {
    console.log("error here")
    return updateResult;
  }

  // redirect("/");
  return null;
}

async function updateUserDetails(
  user: typeof usersTable.$inferSelect,
  details: Details,
) {
  //create object containing insertion data
  const updateData: Partial<typeof usersTable.$inferInsert> = {
    firstName: details.firstName,
    lastName: details.lastName,
  }

  //conditionally add password to insertion data if password is being updated, and if it matches the 
  const password = details.password
  const oldPassword = details.oldPassword;
  if(password && password.trim() !== "" && oldPassword && oldPassword.trim() !== ""){
    if(await argon2.verify(user.password, oldPassword)){ //verify old password matches current before updating new password
      updateData.password = await argon2.hash(password);
    }else{
      return { errors: { oldPassword: ["Old password is incorrect"] } };
    }
  }

  if(password && password.trim() !== ""){
    if(!oldPassword || oldPassword.trim() == ""){
      return { errors: {oldPassword: ["Enter old password to update password"] } };
    }
  }

  await db
    .update(usersTable)
    .set(updateData)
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
  firstName: z.string().min(1, { message: "please enter your first name" }),
  lastName: z.string().optional().or(z.literal("")),
  hobbies: z.array(z.string().nullable()).max(5).optional(),
  password: z
    .string()
    .min(8, { message: "password must be at least 8 characters" })
    .max(100, { message: "password cannot exceed 100 characters" })
    .refine((p) => /[A-Z]/.test(p), {
      message: "password must contain at least 1 uppercase letter",
    })
    .refine((p) => /[a-z]/.test(p), {
      message: "password must contain at least 1 lowercase letter",
    })
    .refine((p) => /[0-9]/.test(p), {
      message: "password must contain at least one digit",
    })
    .refine((p) => /[!@#$%^&*]/.test(p), {
      message: "password must contain at least 1 special character",
    })
    .optional()         //make password optional when updating
    .or(z.literal("")), //allows no change when ""
  oldPassword: z.string().optional().or(z.literal("")),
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
