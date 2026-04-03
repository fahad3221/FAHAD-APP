import { Pool, type QueryResult, type QueryResultRow } from 'pg'

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is not set.')
}

const globalForDb = globalThis as unknown as {
  pool?: Pool
}

const pool =
  globalForDb.pool ??
  new Pool({
    connectionString,
    ssl: {
      rejectUnauthorized: false,
    },
  })

if (process.env.NODE_ENV !== 'production') {
  globalForDb.pool = pool
}

export async function query<RowType extends QueryResultRow>(
  text: string,
  params?: unknown[]
): Promise<QueryResult<RowType>> {
  return pool.query<RowType>(text, params)
}
