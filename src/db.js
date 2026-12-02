import pg from 'pg';
import { readFileSync } from 'node:fs';
const { Pool } = pg;
if (!process.env.DATABASE_URL) throw new Error('Falta DATABASE_URL');

// pg replaces an explicit ssl object when sslmode/sslrootcert are present in
// the connection string. Extract the CA first, then pass TLS options directly.
const databaseUrl = new URL(process.env.DATABASE_URL);
const caPath = databaseUrl.searchParams.get('sslrootcert');
databaseUrl.searchParams.delete('sslmode');
databaseUrl.searchParams.delete('sslrootcert');
const ca = process.env.SUPABASE_CA_CERT?.replace(/\\n/g, '\n')
  || (caPath ? readFileSync(caPath, 'utf8') : undefined);

export const pool = new Pool({
  connectionString: databaseUrl.toString(),
  ssl: process.env.NODE_ENV === 'production'
    ? { rejectUnauthorized: true, ...(ca ? { ca } : {}) }
    : undefined,
  max: process.env.NODE_ENV === 'production' ? 1 : 5,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: 10000,
  statement_timeout: 5000,
  query_timeout: 7000
});
pool.on('error', (err) => console.error(JSON.stringify({ level: 'error', event: 'db_pool_error', message: err.message })));
