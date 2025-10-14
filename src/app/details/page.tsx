"use server";

import { redirect } from "next/navigation";
import ProfileForm from "@/app/components/ProfilePage";
import { getUser, getHobbies } from "@/lib/dal";

/* User details page */
export default async function UpdateDetailsPage() {
  const user = await getUser();
  if (!user) redirect("/login");
  const hobbies = await getHobbies();

  return <ProfileForm user={user} hobbies={hobbies}/>;
}
