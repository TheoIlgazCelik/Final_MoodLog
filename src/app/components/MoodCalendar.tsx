"use server";

/*
  Note this is a particularly fragile implementation. 
  Might be possible to improve by using a grid.
*/

import { getCheckinOfDay, getUser } from "@/lib/dal";
import styles from "./MoodCalendar.module.css";

function daysInMonth(): number {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
}

function startingDay(): number {
  const now = new Date();

  const firstDay = new Date(now.getFullYear(), now.getMonth());

  return firstDay.getDay();
}

function getDate(day: number): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), day + 1);
}

export default async function MoodCalendar() {
  const user = await getUser();
  if (user == null) return;

  const padded = Array.from({ length: startingDay() }, (_, i) => i);
  const days = await Array.fromAsync(
    { length: daysInMonth() },
    async (_, i) => [
      i + 1,
      (await getCheckinOfDay(user.id, getDate(i + 1)))?.mood,
    ],
  );

  return (
    <div className={styles.weekdays}>
      <ul className={styles.container}>
        {/*Note: Aligned with date.getDay() indices*/}
        <li className={styles.weekday}>Sun</li>
        <li className={styles.weekday}>Mon</li>
        <li className={styles.weekday}>Tue</li>
        <li className={styles.weekday}>Wed</li>
        <li className={styles.weekday}>Thu</li>
        <li className={styles.weekday}>Fri</li>
        <li className={styles.weekday}>Sat</li>

        {/* Avoid this visibility stuff by adding padded values here.  */}
        {padded.map((i) => (
          <li
            key={i}
            className={styles.day}
            style={{ visibility: "hidden" }}
          ></li>
        ))}

        {days.map((day) => (
          <li key={day[0]} className={styles.day}>
            {/* TODO: Retrieve the users mood on this day.*/}
            {day[1] != null && day[1]}
            {day[1] == null && day[0]}
          </li>
        ))}
      </ul>
    </div>
  );
}
