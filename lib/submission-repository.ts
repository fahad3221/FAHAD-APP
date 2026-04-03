import { query } from '@/lib/db'
import type { CreateSubmissionInput, Submission } from '@/lib/submission'

type SubmissionRow = {
  id: number
  name: string
  email: string
  password: string
  picture: string
  submitted_at: Date
}

let tableInitialized = false

export async function ensureSubmissionsTable(): Promise<void> {
  if (tableInitialized) {
    return
  }

  await query(`
    CREATE TABLE IF NOT EXISTS submissions (
      id BIGSERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      password TEXT NOT NULL,
      picture TEXT NOT NULL,
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `)

  tableInitialized = true
}

function mapRowToSubmission(row: SubmissionRow): Submission {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    password: row.password,
    picture: row.picture,
    submittedAt: row.submitted_at.toISOString(),
  }
}

export async function listSubmissions(): Promise<Submission[]> {
  await ensureSubmissionsTable()

  const result = await query<SubmissionRow>(
    `
      SELECT id, name, email, password, picture, submitted_at
      FROM submissions
      ORDER BY submitted_at DESC, id DESC;
    `
  )

  return result.rows.map(mapRowToSubmission)
}

export async function createSubmission(
  input: CreateSubmissionInput
): Promise<Submission> {
  await ensureSubmissionsTable()

  const result = await query<SubmissionRow>(
    `
      INSERT INTO submissions (name, email, password, picture)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, email, password, picture, submitted_at;
    `,
    [input.name, input.email, input.password, input.picture]
  )

  return mapRowToSubmission(result.rows[0])
}
