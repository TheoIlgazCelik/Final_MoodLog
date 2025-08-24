drop table if exists affirmations cascade;
drop table if exists favourite_affirmations cascade;
drop table if exists journal cascade;
drop table if exists goals cascade;
drop table if exists hobbies cascade;
drop table if exists checkin cascade;
drop table if exists users cascade;
drop table if exists sessions cascade;
drop table if exists otps cascade;

create table users (
	email varchar(255),
	surname varchar(50) not null,
	firstname varchar(50) not null,
	personality varchar(20),
	hobby1 varchar(50),
	hobby2 varchar(50),
	hobby3 varchar(50),
	hobby4 varchar(50),
	hobby5 varchar(50),
	constraint users_pk primary key (email)
);

create table affirmations (
	affirmation_id serial,
	affirmation_text varchar(255),
	constraint affirmations_pk primary key (affirmation_id)
);

create table favourite_affirmations (
	email varchar(255),
	affirmation_id int not null,
	date_added date not null,
	constraint fav_affirmations_pk primary key (affirmation_id, email),
	constraint fa_email_fk foreign key (email) references users(email),
	constraint fa_id_fk foreign key (affirmation_id) references affirmations(affirmation_id)
);

create table journal (
	entry_id serial,
	email varchar(255) not null,
	entry_text text,
	date_created date default current_date,
	constraint journal_pk primary key (entry_id),
	constraint j_email_fk foreign key (email) references users(email)
);

create table goals (
	goal_id serial,
	email varchar(255) not null,
	goal_text text not null,
	date_created date default current_date,
	date_completed date,
	constraint goal_pk primary key (goal_id),
	constraint g_email_fk foreign key (email) references users(email)
);

create table checkin (
	checkin_id serial,
	email varchar(250) not null,
	checkin_date date default current_date,
	mood int not null,
	constraint checkin_pk primary key (checkin_id),
	constraint checkin_email_fk foreign key (email) references users(email)
);

create table sessions (
	uuid VARCHAR(36) NOT NULL,
	hashed_secret VARCHAR(128) NOT NULL,
	created_at INTEGER NOT NULL, -- unix (seconds)
	last_verified_at INTEGER NOT NULL, -- unix (seconds)

	constraint sessions_pk primary key (uuid)
);

-- one time passwords
create table otps (
	id SERIAL NOT NULL,
	-- otp not necessarily associated with user (on reg user doesn't exist yet)
	email VARCHAR(255) NOT NULL, -- Doesn't necessarily 
	hashed_secret VARCHAR(128) NOT NULL,
	created_at INTEGER NOT NULL, -- unix (seconds)
	used BOOLEAN NOT NULL DEFAULT false, -- whether the otp has been used

	constraint otps_pk primary key (id)
);
