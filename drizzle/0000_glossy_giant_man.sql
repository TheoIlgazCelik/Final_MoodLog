CREATE TYPE "public"."moods_enum" AS ENUM('Happy', 'Sad', 'Anxious', 'Excited', 'Tired');--> statement-breakpoint
CREATE TABLE "affirmations" (
	"id" serial PRIMARY KEY NOT NULL,
	"text" varchar(255)
);
--> statement-breakpoint
CREATE TABLE "check_ins" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" serial NOT NULL,
	"date" date NOT NULL,
	"mood" "moods_enum" NOT NULL,
	CONSTRAINT "check_ins_user_id_date_unique" UNIQUE("user_id","date")
);
--> statement-breakpoint
CREATE TABLE "favourite_affirmations" (
	"affirmation_id" serial NOT NULL,
	"user_id" serial NOT NULL,
	"date_added" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "favourite_affirmations_affirmation_id_user_id_pk" PRIMARY KEY("affirmation_id","user_id")
);
--> statement-breakpoint
CREATE TABLE "goals" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" serial NOT NULL,
	"text" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"completed" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "hobbies" (
	"id" serial PRIMARY KEY NOT NULL,
	"hobby1" varchar(255),
	"hobby2" varchar(255),
	"hobby3" varchar(255),
	"hobby4" varchar(255),
	"hobby5" varchar(255),
	"user_id" serial NOT NULL
);
--> statement-breakpoint
CREATE TABLE "journals" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" serial NOT NULL,
	"title" text,
	"text" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "one_time_passwords" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" varchar(255) NOT NULL,
	"hashed_secret" varchar(128) NOT NULL,
	"expires_at" integer NOT NULL,
	"used" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sessions" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" serial NOT NULL,
	"secret_hash" varchar(64) NOT NULL,
	"expires_at" integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" varchar(255) NOT NULL,
	"init_complete" boolean DEFAULT false NOT NULL,
	"first_name" varchar(50),
	"last_name" varchar(50),
	"personality" varchar(20),
	"current_goal_streak" integer DEFAULT 0 NOT NULL,
	"current_goal_streak_started" timestamp,
	"goal_streak_last_update" timestamp,
	"longest_goal_streak" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "check_ins" ADD CONSTRAINT "check_ins_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "favourite_affirmations" ADD CONSTRAINT "favourite_affirmations_affirmation_id_affirmations_id_fk" FOREIGN KEY ("affirmation_id") REFERENCES "public"."affirmations"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "favourite_affirmations" ADD CONSTRAINT "favourite_affirmations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "goals" ADD CONSTRAINT "goals_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "hobbies" ADD CONSTRAINT "hobbies_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "journals" ADD CONSTRAINT "journals_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;