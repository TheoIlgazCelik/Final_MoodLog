import { Pool } from "pg";

// Use dotenv
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB,
  port: 5432,

  max: 20,
});

export default pool;
