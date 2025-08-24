import 'server-only';

import { Pool } from "pg";

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB,
  port: 5432,

  max: 20,
});

export {pool};

export async function getOrCreateUser(values: {
  email: string;
  firstname: string;
  surname: string;
}) {
  const queryText = `
    INSERT INTO users (email, firstname, surname)
    VALUES ($1, $2, $3)
    ON CONFLICT (email) DO NOTHING
    RETURNING *;
  ``;

  const client = await pool.connect();
  try {
    const result = await client.query(queryText, [values.email, values.firstname, values.surname]);

    if (result.rowCount !== 1) {
      throw new Error(); // Shouldn't happen
    }

    return result.rows[0];

  } catch (err) {
    console.log('39', err);
  } finally {
    client.release();
  }
}
