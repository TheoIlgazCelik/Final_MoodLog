CREATE TABLE account(
    account_id SERIAL PRIMARY KEY,
    email VARCHAR(512) UNIQUE,
    password VARCHAR(512),
    pepper VARCHAR(10),

    firstname VARCHAR(256),
    lastname  VARCHAR(256),

    personality VARCHAR(256)
);

CREATE TABLE hobby (
    account_id INTEGER REFERENCES account(account_id),

    hobby VARCHAR(256)
);

CREATE TABLE checkin (
    account_id INTEGER REFERENCES account(account_id),

    date DATE,
    mood VARCHAR(256)
);

CREATE TABLE goal(
    goal_id SERIAL PRIMARY KEY,
    account_id INTEGER REFERENCES account(account_id),

    info VARCHAR(256),
    created DATE not NULL,
    completed DATE
);

-- Is this out of scope?
CREATE TABLE journal (
    entry_id SERIAL PRIMARY KEY,
    account_id INTEGER REFERENCES account(account_id),

    text TEXT,
    created DATE
);

CREATE TABLE affirmation (
    affirmation_id SERIAL PRIMARY KEY,
    text TEXT
);

CREATE TABLE favouriteaffirmation (
    account_id INTEGER REFERENCES account(account_id),
    affirmation_id INTEGER REFERENCES affirmation(affirmation_id),

    date DATE
);
