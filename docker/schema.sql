drop table if exists affirmations cascade;
drop table if exists favourite_affirmations cascade;
drop table if exists journal cascade;
drop table if exists goals cascade;
drop table if exists hobbies cascade;
drop table if exists checkin cascade;
drop table if exists users cascade;

create table users (
	email varchar(255),
	surname varchar(50) not null,
	firstname varchar(50) not null,
	password varchar(255) not null,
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
	title varchar(100) not null,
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

