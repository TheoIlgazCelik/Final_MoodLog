import { pgTable } from "drizzle-orm/pg-core";
import * as t from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: t.serial().notNull().primaryKey(),
  email: t.varchar({ length: 255 }).notNull().unique(),
  initComplete: t.boolean("init_complete").notNull().default(false),
  firstName: t.varchar("first_name", { length: 50 }),
  lastName: t.varchar("last_name", { length: 50 }),
  personality: t.varchar({ length: 20 }),

  currentGoalStreak: t.integer("current_goal_streak").notNull().default(0),
  currentGoalStreakStarted: t.timestamp("current_goal_streak_started", {
    mode: "date",
  }),
  goalStreakLastUpdate: t.timestamp("goal_streak_last_update", {
    mode: "date",
  }),
  longestGoalStreak: t.integer("longest_goal_streak").notNull().default(0),
  password: t.varchar({ length: 255 }).notNull(),
});

export const hobbiesTable = pgTable("hobbies", {
  id: t.serial().notNull().primaryKey(),
  hobby1: t.varchar({ length: 255 }),
  hobby2: t.varchar({ length: 255 }),
  hobby3: t.varchar({ length: 255 }),
  hobby4: t.varchar({ length: 255 }),
  hobby5: t.varchar({ length: 255 }),
  userId: t
      .serial("user_id")
      .notNull()
      .references(() => usersTable.id),
})

export const affirmationsTable = pgTable("affirmations", {
  id: t.serial().notNull().primaryKey(),
  text: t.varchar({ length: 255 }),
});

export const favouriteAffirmationsTable = pgTable(
  "favourite_affirmations",
  {
    affirmationId: t
      .serial("affirmation_id")
      .notNull()
      .references(() => affirmationsTable.id),
    userId: t
      .serial("user_id")
      .notNull()
      .references(() => usersTable.id),
    dateAdded: t
      .timestamp("date_added", { mode: "date" })
      .notNull()
      .defaultNow(),
  },
  (table) => [t.primaryKey({ columns: [table.affirmationId, table.userId] })],
);

export const journalsTable = pgTable("journals", {
  id: t.serial().notNull().primaryKey(),
  userId: t
    .serial("user_id")
    .notNull()
    .references(() => usersTable.id),
  title: t.text(),
  text: t.text(),
  createdAt: t.timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

export const goalsTable = pgTable("goals", {
  id: t.serial().notNull().primaryKey(),
  userId: t
    .serial("user_id")
    .notNull()
    .references(() => usersTable.id),
  text: t.text(),
  createdAt: t.timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
  completed: t.boolean("completed").notNull().default(false),
});

// This
export const possibleMoods = [
  "Happy",
  "Sad",
  "Anxious",
  "Excited",
  "Tired",
] as const;
export const moodsEnum = t.pgEnum("moods_enum", possibleMoods);
export const checkInsTable = pgTable(
  "check_ins",
  {
    id: t.serial().notNull().primaryKey(),
    userId: t
      .serial("user_id")
      .notNull()
      .references(() => usersTable.id),
    date: t.date({ mode: "date" }).notNull(),
    mood: moodsEnum("mood").notNull(),
  },
  (table) => [t.unique().on(table.userId, table.date)],
);

export const oneTimePasswordsTable = pgTable("one_time_passwords", {
  id: t.serial().notNull().primaryKey(),
  email: t.varchar({ length: 255 }).notNull(), // Not always an existing user
  hashedCode: t.varchar("hashed_secret", { length: 128 }).notNull(),
  expiresAt: t.integer("expires_at").notNull(),
  used: t.boolean().notNull().default(false),
});

export const sessionsTable = pgTable("sessions", {
  id: t.serial().notNull().primaryKey(),
  userId: t
    .serial("user_id")
    .notNull()
    .references(() => usersTable.id),
  secretHash: t.varchar("secret_hash", { length: 64 }).notNull(),
  expiresAt: t.integer("expires_at").notNull(),
});
