'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState } from 'react'
import type { Submission } from '@/lib/submission'

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  const loadSubmissions = useCallback(async () => {
    setIsLoading(true)
    setErrorMessage('')

    try {
      const response = await fetch('/api/submissions', {
        cache: 'no-store',
      })

      if (!response.ok) {
        throw new Error('Failed to fetch submissions')
      }

      const json = (await response.json()) as { submissions?: Submission[] }
      setSubmissions(Array.isArray(json.submissions) ? json.submissions : [])
    } catch {
      setErrorMessage('Could not load submissions right now.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadSubmissions()
  }, [loadSubmissions])

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-900">
      <section className="mx-auto w-full max-w-5xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Submitted Form Data</h1>
            <p className="mt-2 text-sm text-slate-600">
              This page shows all submitted records from the database.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void loadSubmissions()}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Refresh
            </button>
            <Link
              href="/"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Add new submission
            </Link>
          </div>
        </div>

        {isLoading ? (
          <p className="mt-6 rounded-md bg-slate-100 px-4 py-3 text-sm text-slate-700">
            Loading submissions...
          </p>
        ) : null}

        {errorMessage ? (
          <p className="mt-6 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
            {errorMessage}
          </p>
        ) : null}

        {!isLoading && !errorMessage && submissions.length === 0 ? (
          <p className="mt-6 rounded-md bg-slate-100 px-4 py-3 text-sm text-slate-700">
            No data found. Submit the sign-up form first.
          </p>
        ) : null}

        {!isLoading && submissions.length > 0 ? (
          <div className="mt-6 grid gap-4">
            {submissions.map((submission) => (
              <article
                key={submission.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="relative h-24 w-24 overflow-hidden rounded-lg border border-slate-300 bg-white">
                    <Image
                      src={submission.picture}
                      alt={`${submission.name} profile picture`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="grid gap-1 text-sm">
                    <p>
                      <span className="font-semibold">Name:</span> {submission.name}
                    </p>
                    <p>
                      <span className="font-semibold">Email:</span> {submission.email}
                    </p>
                    <p>
                      <span className="font-semibold">Password:</span>{' '}
                      {submission.password}
                    </p>
                    <p>
                      <span className="font-semibold">Submitted At:</span>{' '}
                      {new Date(submission.submittedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  )
}
