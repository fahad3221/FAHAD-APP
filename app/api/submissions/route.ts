import { NextResponse } from 'next/server'
import {
  createSubmission,
  listSubmissions,
} from '@/lib/submission-repository'

type CreateSubmissionRequestBody = {
  name?: unknown
  email?: unknown
  password?: unknown
  picture?: unknown
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function toSafeSubmissionInput(body: CreateSubmissionRequestBody) {
  const name = isNonEmptyString(body.name) ? body.name.trim() : null
  const email = isNonEmptyString(body.email) ? body.email.trim() : null
  const password = isNonEmptyString(body.password) ? body.password : null
  const picture = isNonEmptyString(body.picture) ? body.picture : null

  if (!name || !email || !password || !picture) {
    return null
  }

  return { name, email, password, picture }
}

export async function GET() {
  try {
    const submissions = await listSubmissions()
    return NextResponse.json({ submissions })
  } catch (error) {
    console.error('GET /api/submissions failed', error)
    return NextResponse.json(
      { error: 'Could not load submissions.' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateSubmissionRequestBody
    const safeInput = toSafeSubmissionInput(body)

    if (!safeInput) {
      return NextResponse.json(
        { error: 'Invalid submission data.' },
        { status: 400 }
      )
    }

    const createdSubmission = await createSubmission(safeInput)
    return NextResponse.json({ submission: createdSubmission }, { status: 201 })
  } catch (error) {
    console.error('POST /api/submissions failed', error)
    return NextResponse.json(
      { error: 'Could not save submission.' },
      { status: 500 }
    )
  }
}
