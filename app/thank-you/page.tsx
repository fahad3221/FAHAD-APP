'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function ThankYouPage() {
  const router = useRouter()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      router.push('/submissions')
    }, 10800)

    return () => window.clearTimeout(timer)
  }, [router])

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 text-slate-900">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="text-3xl font-bold">
          Thank you for submitting! <span className="text-rose-500">❤</span>
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          You are being redirected to the submitted data page.
        </p>
        <Link
          href="/submissions"
          className="mt-6 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          Go now
        </Link>
      </section>
    </main>
  )
}
