import { sql } from 'drizzle-orm';
import { pgTable } from 'drizzle-orm/pg-core';
import * as t from 'drizzle-orm/pg-core';

export const usersTable = pgTable('users', {
  email: t.varchar({length: 255}).notNull().primaryKey(),
  firstName: t.varchar("first_name", {length: 50}).notNull(),
  lastName: t.varchar("last_name", {length: 50}).notNull(),
  personality: t.varchar({length: 20}),
});

export const affirmationsTable = pgTable('affirmations', {
  id: t.serial().notNull().primaryKey(),
  text: t.varchar({length: 255}),
});

export const favouriteAffirmationsTable = pgTable('favourite_affirmations', {
  affirmationId: t.serial('affirmation_id').notNull().references(() => affirmationsTable.id),
  email: t.varchar({length: 255}).notNull().references(() => usersTable.email),
  dateAdded: t.timestamp('date_added', {mode: 'date'}).notNull().defaultNow(),
}, (table) => [
    t.primaryKey({ columns: [table.affirmationId, table.email] }),
]);

export const journalsTable = pgTable('journals', {
  id: t.serial().notNull().primaryKey(),
  email: t.varchar({length: 255}).references(() => usersTable.email),
  text: t.text(),
  createdAt: t.timestamp('created_at', {mode: 'date'}).notNull().defaultNow(),
});

export const goalsTable = pgTable('goals', {
  id: t.serial().notNull().primaryKey(),
  email: t.varchar({length: 255}).notNull().references(() => usersTable.email),
  text: t.text(),
  createdAt: t.timestamp('created_at', {mode: 'date'}).notNull().defaultNow(),
  completedAt: t.timestamp('completed_at', {mode: 'date'}),
});

export const checkInsTable = pgTable('check_ins', {
  id: t.serial().notNull().primaryKey(),
  email: t.varchar({length: 255}).references(() => usersTable.email),
  date: t.timestamp({mode: 'date'}).notNull(),
  mood: t.integer().notNull(),
});

export const oneTimePasswordsTable = pgTable('one_time_passwords', {
  id: t.serial().notNull().primaryKey(),
  email: t.varchar({length: 255}).notNull(), // Not always an existing user
  hashedSecret: t.varchar('hashed_secret', {length: 128}).notNull(),
  createdAt: t.integer('created_at')
              .notNull()
              .default(sql`extract(epoch from now())`),
  used: t.boolean().default(false),
});

