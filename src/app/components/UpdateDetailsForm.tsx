"use client";

import { useActionState, useState } from "react";
import { updateDetails } from "@/app/details/actions";

interface User {
  firstName: string | null;
  lastName: string | null;
}

interface ClientComponentProps {
  user: User | null | undefined;
}

export default function UpdateDetailsForm({ user }: ClientComponentProps) {
  const [state, updateDetailsAction] = useActionState(updateDetails, null);

  const [firstName, setFirstName] = useState(user?.firstName ?? "");
  const [lastName, setLastName] = useState(user?.lastName ?? "");

  return (
    <form action={updateDetailsAction}>
      <label htmlFor="firstName">First Name</label>
      <input
        id="firstName"
        name="firstName"
        type="text"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />

      {!!state?.errors.firstName && (
        <ul>
          {state.errors.firstName.map((err, idx) => (
            <li key={idx}>{err}</li>
          ))}
        </ul>
      )}

      <label htmlFor="lastName">Last Name</label>
      <input
        id="lastName"
        name="lastName"
        type="text"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />

      {!!state?.errors.lastName && (
        <ul>
          {state.errors.lastName.map((err, idx) => (
            <li key={idx}>{err}</li>
          ))}
        </ul>
      )}

      <button type="submit">Submit</button>
    </form>
  );
}
