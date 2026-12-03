import pg from 'pg';
import { env } from './env.ts';

export const pool = new pg.Pool({
  host: env.DB_HOST,
  port: env.DB_PORT,
  database: env.DB_NAME,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  connectionTimeoutMillis: 5000,
  query_timeout: 5000,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});


export async function checkDatabaseReadiness() {
  const client = await pool.connect();
  try {
    await client.query('SELECT 1');
  } finally {
    client.release();
  }
}

