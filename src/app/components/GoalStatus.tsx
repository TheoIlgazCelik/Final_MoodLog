// 'use server';

// import { createDailyGoal } from '@/app/actions/goals';
// import CompleteGoalButton from '@/app/components/CompleteGoalButton';
// import { getDailyGoal, getUser } from '@/lib/dal';
// import styles from './StreakTracker.module.css';

// export default async function GoalStatus() {
//   const user = await getUser();
//   if (!user) return null;

//   const goal = await getDailyGoal(user.id);

//   // If no goal yet
//   if (!goal) {
//     return (
//       <div className={styles.goalCardContainer}>
//         <h2 className={styles.cardTitle}>Today&#39;s Goals</h2>

//         <div className={styles.emptyState}>
//           <svg
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             style={{ width: '2rem', height: '2rem' }}
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               strokeWidth={2}
//               d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
//             />
//           </svg>
//           <p className={styles.emptyText}>No goals yet. Add one below!</p>
//         </div>

//         <form action={createDailyGoal} className={styles.goalForm}>
//           <input
//             name="text"
//             placeholder="Add a new goal..."
//             className={styles.goalInput}
//             required
//           />
//           <button type="submit" className={styles.addButton}>Add Goal</button>
//         </form>
//       </div>
//     );
//   }

//   // If goal exists
//   return (
//     <div className={styles.goalCardContainer}>
//       <h2 className={styles.cardTitle}>Today's Goals</h2>

//       <div
//         className={`${styles.goalItem} ${goal.completed ? styles.completed : ''}`}
//       >
//         <svg
//           className={styles.goalIcon}
//           fill={goal.completed ? 'currentColor' : 'none'}
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           {goal.completed ? (
//             <path
//               fillRule="evenodd"
//               d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//               clipRule="evenodd"
//             />
//           ) : (
//             <circle cx="12" cy="12" r="10" strokeWidth={2} />
//           )}
//         </svg>

//         <span className={styles.goalText}>{goal.text}</span>

//         {!goal.completed && (
//           <CompleteGoalButton />
//         )}
//       </div>
//     </div>
//   );
// }
"use server";

import {
  completeGoal,
  createDailyGoal,
  deleteDailyGoal,
} from "@/app/actions/goals";
import { getDailyGoal, getUser } from "@/lib/dal";
import styles from "./StreakTracker.module.css";

export default async function GoalStatus() {
  const user = await getUser();
  if (!user) return null;

  const goal = await getDailyGoal(user.id);

  return (
    <div className={styles.goalCardContainer}>
      <h2 className={styles.cardTitle}>Today&#39;s Goal</h2>

      {goal ? (
        <div
          className={styles.goalItem}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
        >
          {/* Complete Goal Form */}
          <form action={completeGoal}>
            <input type="hidden" name="goalId" value={goal.id} />
            <button
              type="submit"
              className={styles.completeButton}
              disabled={goal.completed}
            >
              {goal.completed ? "✔ Completed" : "Mark Complete"}
            </button>
          </form>

          {/* Goal Text */}
          <span
            className={styles.goalText}
            style={{ textDecoration: goal.completed ? "line-through" : "none" }}
          >
            {goal.text}
          </span>

          {/* Delete Goal Form */}
          <form action={deleteDailyGoal}>
            <input type="hidden" name="goalId" value={goal.id} />
            <button
              type="submit"
              className={styles.deleteButton}
              aria-label="Delete goal"
            >
              &#128465;
            </button>
          </form>
        </div>
      ) : (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>No goal yet. Add one below!</p>
        </div>
      )}

      {/* Add New Goal Form */}
      {!goal && (
        <form
          action={createDailyGoal}
          className={styles.goalForm}
          style={{ marginTop: "1rem" }}
        >
          <input type="hidden" name="userId" value={user.id} />
          <input
            name="text"
            placeholder="Add a new goal..."
            className={styles.goalInput}
            required
          />
          <button type="submit" className={styles.addButton}>
            Add Goal
          </button>
        </form>
      )}
    </div>
  );
}
