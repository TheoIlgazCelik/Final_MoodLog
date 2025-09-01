"use server";

import { redirect } from "next/navigation";

import UpdateDetailsForm from "@/app/components/UpdateDetailsForm";
import { getUser } from "@/lib/dal";

export default async function UpdateDetailsPage() {
  const user = await getUser();
  if (!user) redirect("/login");

  return <UpdateDetailsForm user={user} />;
}
