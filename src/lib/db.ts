import 'server-only';

import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';

import * as schema from '@/lib/schema';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL!,
});


// Database pool 
const db = drizzle(pool, {schema});
export default db;
