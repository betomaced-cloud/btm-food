import fs from 'fs';
import path from 'path';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema.ts';

declare global {
  var _postgresPool: Pool | undefined;
}

export function isSqlProxySocketReady(): boolean {
  const sqlHost = process.env.SQL_HOST?.trim();
  if (!sqlHost) return false;
  if (!sqlHost.startsWith('/')) return true;
  try {
    return fs.existsSync(path.join(sqlHost, '.s.PGSQL.5432'));
  } catch {
    return false;
  }
}

export const createPool = () => {
  if (!global._postgresPool) {
    global._postgresPool = new Pool({
      host: process.env.SQL_HOST,
      user: process.env.SQL_USER,
      password: process.env.SQL_PASSWORD,
      database: process.env.SQL_DB_NAME,
      max: 10,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 15000,
      keepAlive: true,
      keepAliveInitialDelayMillis: 10000,
      allowExitOnIdle: false,
    });

    global._postgresPool.on('error', (err) => {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('Connection terminated unexpectedly')) {
        console.warn('SQL pool recycled an idle connection dropped by proxy.');
        return;
      }
      console.error('SQL pool error:', msg);
    });
  }
  return global._postgresPool;
};

const pool = createPool();

export const db = drizzle(pool, { schema });
