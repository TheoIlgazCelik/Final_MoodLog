'use server';

import { createDailyGoal } from '@/app/actions/goals';
import { getDailyGoal, getUser } from '@/lib/dal';
import CompleteGoalButton from '@/app/components/CompleteGoalButton';
import styles from './StreakTracker.module.css';

export default async function GoalStatus() {
  const user = await getUser();
  if (!user) return null;

  const goal = await getDailyGoal(user.id);

  return (
    <div className={styles.goalCardContainer}>
      <h2 className={styles.cardTitle}>Today's Goals</h2>

      {goal == null ? (
        <>
          {/* Empty State - Shows when no goal exists */}
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <svg 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                style={{ width: '2rem', height: '2rem' }}
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                />
              </svg>
            </div>
            <p className={styles.emptyText}>No goals yet. Add one below!</p>
          </div>

          {/* FUNCTIONAL Form - Submits to createDailyGoal server action */}
          <form action={createDailyGoal} className={styles.goalForm}>
            <div className={styles.inputWrapper}>
              <input
                id="text"
                name="text"
                placeholder="Add a new goal..."
                className={styles.goalInput}
                required
              />
              <svg 
                className={styles.inputIcon} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 4v16m8-8H4" 
                />
              </svg>
            </div>
            <button type="submit" className={styles.addButton}>
              Add Goal
            </button>
          </form>
        </>
      ) : (
        // Goal Display - Shows the goal when it exists
        <div className={styles.goalsList}>
          <div className={`${styles.goalItem} ${goal.completed ? styles.completed : ''}`}>
            <div className={styles.goalContent}>
              {/* Icon changes based on completion state */}
              <svg 
                className={styles.goalIcon} 
                fill={goal.completed ? "currentColor" : "none"}
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                {goal.completed ? (
                  // Filled check circle when completed
                  <path 
                    fillRule="evenodd" 
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" 
                    clipRule="evenodd" 
                  />
                ) : (
                  // Empty circle when not completed
                  <circle cx="12" cy="12" r="10" strokeWidth={2} />
                )}
              </svg>
              <span className={styles.goalText}>{goal.text}</span>
            </div>
            {/* FUNCTIONAL CompleteGoalButton - Only shows when not completed */}
            {!goal.completed && (
              <CompleteGoalButton className={styles.deleteButton} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
