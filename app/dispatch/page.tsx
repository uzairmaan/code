'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { DispatchWizard } from '@/components/dispatch-wizard/dispatch-wizard'
import { DispatchFormData } from '@/lib/dispatch-schema'

const priorityLabels: Record<string, string> = {
  'steady-miles': 'Steady miles',
  'home-time': 'More home time',
  'specific-lanes': 'Specific lanes',
  'fewer-empty-miles': 'Fewer empty miles',
}

const nextSteps = [
  'A dispatcher reads your note and your lanes.',
  'We call or text you — usually the same day.',
  'If we’re a fit, we start lining up freight that suits your truck.',
]

export default function DispatchPage() {
  const [submitted, setSubmitted] = useState<DispatchFormData | null>(null)

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
        <div className="max-w-xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-ink text-3xl text-white">✓</div>
          <h1 className="mb-4 font-clash text-4xl font-bold md:text-5xl">You&rsquo;re on the board.</h1>
          <p className="mb-8 text-lg text-gray-600">
            A real dispatcher will read this and reach out — usually the same day. No pressure, no runaround.
          </p>

          <div className="mb-8 grid gap-4 text-left sm:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-sm text-gray-500">Truck</p>
              <p className="font-bold capitalize text-ink">{submitted.truckType.replace('-', ' ')}</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-4">
              <p className="text-sm text-gray-500">What matters most</p>
              <p className="font-bold text-ink">{priorityLabels[submitted.priority] ?? '—'}</p>
            </div>
          </div>

          <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6 text-left">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-500">What happens next</p>
            <ol className="space-y-3 text-sm text-gray-700">
              {nextSteps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-ink text-xs font-bold text-white">{i + 1}</span>
                  <span className="leading-relaxed">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <Link href="/" className="text-sm font-semibold text-gray-500 transition-colors hover:text-gray-800">
            ← Back to home
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 pb-20 pt-36">
      <div className="container mx-auto">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h1 className="mb-4 font-clash text-5xl font-bold tracking-tight md:text-6xl">Talk to a dispatcher</h1>
          <p className="text-xl text-gray-600">
            Tell us how you run. It takes a few minutes, and a real person takes it from there — no forced loads, no contracts.
          </p>
        </div>
        <DispatchWizard onSuccess={(data) => setSubmitted(data)} />
      </div>
    </main>
  )
}
