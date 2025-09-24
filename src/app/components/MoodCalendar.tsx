"use client";

/*
  Note this is a particularly fragile implementation. 
  Might be possible to improve by using a grid.
*/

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

function getDay(nthDayInMonth: number): number {
  return nthDayInMonth - startingDay();
}

function inMonth(day: number): boolean {
  const startsAt = startingDay();
  const dim = daysInMonth();

  return day - startsAt > 0 && day - startsAt <= dim;
}

export default function MoodCalendar() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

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

        {days.map((nthDay) => (
          <li
            key={nthDay}
            className={styles.day}
            style={{ visibility: inMonth(nthDay) ? "visible" : "hidden" }}
          >
            {/* TODO: Retrieve the users mood on this day.*/}
            {getDay(nthDay)}
          </li>
        ))}
      </ul>
    </div>
  );
}
