"use client";

import React, { useActionState, useState } from "react";
import { updateDetails } from "@/app/details/actions";
import styles from "./ProfilePage.module.css";
import Image from "next/image";
import Link from "next/link";

/* interface for user object */
interface User {
  firstName: string | null;
  lastName: string | null;
  email: string | null;
  password: string | null;
}

/* interface for hobbies object */
interface Hobbies {
  hobby1: string | null;
  hobby2: string | null;
  hobby3: string | null;
  hobby4: string | null;
  hobby5: string | null;
}

/* Props expected by the client component */
interface ClientComponentProps {
  user: User | null | undefined;
  hobbies: Hobbies | null | undefined;
}

/* Form for the user to edit their profile details */
function EditProfileForm({
  firstName,
  lastName,
  setFirstName,
  setLastName,
  hobbies,
  setHobbies,
  setPassword,
  verifyOldPassword,
}: {
  user: User | null | undefined;
  firstName: string;
  lastName: string;
  setFirstName: React.Dispatch<React.SetStateAction<string>>;
  setLastName: React.Dispatch<React.SetStateAction<string>>;
  hobbies: string[];
  setHobbies: React.Dispatch<React.SetStateAction<string[]>>;
  newPassword: string;
  setPassword: React.Dispatch<React.SetStateAction<string>>;
  oldPassword: string;
  verifyOldPassword: React.Dispatch<React.SetStateAction<string>>;
}) {
  const [state, updateDetailsAction] = useActionState(updateDetails, null);
  // Function to handle updating a hobby
  const handleHobbyChange = (index: number, value: string) => {
    const newHobbies = [...hobbies];
    newHobbies[index] = value;
    setHobbies(newHobbies);
  };

  // Function to add a new empty hobby
  const addHobby = () => {
    if (hobbies.length < 5) {
      setHobbies([...hobbies, ""]);
    }
  };

  // Function to delete a hobby
  const deleteHobby = (index: number) => {
    setHobbies((prev) => prev.filter((_, i) => i !== index));
  };

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [changePassword, setChangePassword] = useState(false);

  return (
    <form action={updateDetailsAction}>
      <h1 className={styles.profileHeader}>Edit Profile</h1>
      <label className={styles.detailName} htmlFor="firstName">
        First Name
      </label>
      <input
        className={styles.detailInput}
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

      <label className={styles.detailName} htmlFor="lastName">
        Last Name
      </label>
      <input
        className={styles.detailInput}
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

      <p className={styles.detailName}>Hobbies</p>
      {hobbies.map((hobby, index) => (
        <div key={index} className={styles.hobbyInput}>
          <input
            className={styles.detailInput}
            type="text"
            name="hobbies[]"
            value={hobby}
            onChange={(e) => handleHobbyChange(index, e.target.value)}
            placeholder={`Hobby ${index + 1}`}
          />
          <Image
            src="/delete.png"
            alt="del"
            width={20}
            height={20}
            className={styles.deleteButton}
            onClick={() => deleteHobby(index)}
          />
        </div>
      ))}

      {hobbies.length < 5 && (
        <button
          className={styles.addHobbyButton}
          type="button"
          onClick={addHobby}
        >
          Add Hobby
        </button>
      )}

      <p
        className={styles.changePasswordP}
        onClick={() => setChangePassword((prev) => !prev)}
      >
        {!changePassword ? "Change Password" : "Cancel"}
      </p>
      {changePassword && (
        <div className={styles.changePasswordWrapper}>
          <label className={styles.detailName} htmlFor="oldPassword">
            Enter Old Password
          </label>
          <div className={styles.passwordInputWrapper}>
            <input
              className={styles.detailInput}
              id="oldPassword"
              name="oldPassword"
              type={showOldPassword ? "text" : "password"}
              onChange={(e) => verifyOldPassword(e.target.value)}
            />
            <Image
              src={showOldPassword ? "eye-closed-icon.svg" : "/eye-icon.svg"}
              alt="toggle show password"
              width={20}
              height={20}
              onClick={() => setShowOldPassword((prev) => !prev)}
            />
          </div>

          {!!state?.errors.oldPassword && (
            <ul className={styles.error}>
              {state.errors.oldPassword.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}
          <label className={styles.detailName} htmlFor="newPassword">
            Enter New Password
          </label>
          <div className={styles.passwordInputWrapper}>
            <input
              className={styles.detailInput}
              id="password"
              name="password"
              type={showNewPassword ? "text" : "password"}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Image
              src={showNewPassword ? "eye-closed-icon.svg" : "/eye-icon.svg"}
              alt="toggle show password"
              width={20}
              height={20}
              onClick={() => setShowNewPassword((prev) => !prev)}
            />
          </div>

          {!!state?.errors.password && (
            <ul className={styles.error}>
              {state.errors.password.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}
        </div>
      )}
      <button type="submit">Save</button>
    </form>
  );
}

/* Form for the user to view their details */
function ViewProfileForm({
  user,
  firstName,
  lastName,
  hobbies,
  setEditing,
}: {
  user: User | null | undefined;
  firstName: string;
  lastName: string;
  hobbies: string[];
  setEditing: (v: boolean) => void;
}) {
  return (
    <div>
      <h1 className={styles.profileHeader}>Your Profile</h1>
      {firstName ? (
        <div className={styles.nameView}>
          <p className={styles.detailName}>
            Name: {firstName} {lastName}
          </p>
        </div>
      ) : (
        <div className={styles.noNameView}>
          <div className={styles.setupIncompleteNotice}>
            <p>Account set up incomplete...</p>
            <button
              className={styles.finishSetupPrompt}
              onClick={() => setEditing(true)}
            >
              finish setting up?
            </button>
          </div>
        </div>
      )}
      <p className={styles.detailName}>Email: {user?.email}</p>
      <p className={styles.detailName}>Hobbies</p>
      {hobbies.length > 0 ? (
        <ul>
          {hobbies.map((hobby, i) => (
            <li key={i}>{hobby}</li>
          ))}
        </ul>
      ) : (
        <p>No hobbies yet</p>
      )}
      <Link href="/savedAffirmations" className={styles.detailNameLink}>
        View Saved Affirmations →
      </Link>
    </div>
  );
}

/* Default form that renders the editing or view forms conditionally */
export default function ProfileForm({ user, hobbies }: ClientComponentProps) {
  const [editing, setEditing] = useState(false);
  const [firstName, setFirstName] = useState(user?.firstName ?? "");
  const [lastName, setLastName] = useState(user?.lastName ?? "");
  const [newPassword, setPassword] = useState(user?.password ?? "");
  const [oldPassword, verifyOldPassword] = useState(user?.password ?? "");

  const [hobbiesState, setHobbiesState] = useState<string[]>(
    hobbies
      ? Object.entries(hobbies)
          .filter(([key]) => key.startsWith("hobby")) // Only map the hobbies attributes that start with "hobby" (not userId etc.)
          .map(([, value]) => value)
          .filter((h): h is string => !!h)
      : []
  );

  return (
    <div className={styles.profileBox}>
      <div className={styles.editButton}>
        {!editing && (
          <button onClick={() => setEditing(true)}>Edit Profile</button>
        )}
        {editing && <button onClick={() => setEditing(false)}>Back</button>}
      </div>
      {/* conditionally render the edit or view form */}
      {editing ? (
        <EditProfileForm
          user={user}
          firstName={firstName}
          lastName={lastName}
          setFirstName={setFirstName}
          setLastName={setLastName}
          hobbies={hobbiesState}
          setHobbies={setHobbiesState}
          newPassword={newPassword}
          setPassword={setPassword}
          oldPassword={oldPassword}
          verifyOldPassword={verifyOldPassword}
        />
      ) : (
        <ViewProfileForm
          user={user}
          firstName={firstName}
          lastName={lastName}
          hobbies={hobbiesState}
          setEditing={setEditing}
        />
      )}
    </div>
  );
}
