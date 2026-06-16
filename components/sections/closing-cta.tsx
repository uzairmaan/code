import React from 'react'
import Link from 'next/link'

export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white px-4 py-32 lg:px-8">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(600px at 50% 0%, rgba(255,138,0,0.08), transparent 70%)' }}
      />
      <div className="container relative z-10 mx-auto max-w-2xl text-center">
        <h2 className="font-clash text-5xl font-bold tracking-tight md:text-6xl">Done hunting the load board?</h2>
        <p className="mx-auto mt-6 max-w-xl text-xl leading-relaxed text-gray-600">
          Ready for a dispatcher who actually picks up the phone &mdash; and treats your truck like it&rsquo;s their own? Let&rsquo;s talk.
        </p>
        <div className="mt-10">
          <Link
            href="/dispatch"
            className="inline-block rounded-full bg-ink px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-ink-dark"
          >
            Talk to a dispatcher
          </Link>
        </div>
        <p className="mt-6 text-sm text-gray-500">No forced loads. No contracts. We&rsquo;ll tell you straight if we&rsquo;re a fit.</p>
      </div>
    </section>
  )
}
