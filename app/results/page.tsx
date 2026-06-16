import React from 'react'
import Link from 'next/link'
import { ScrollReveal } from '@/components/scroll-reveal'

const spotlights = [
  {
    name: 'Marcus Johnson',
    role: 'Dedicated-lane driver',
    rig: '2018 Freightliner Cascadia · Dry van',
    experience: '18 years OTR',
    quote:
      'I was tired of chasing rates on the board. They set me up on a regional produce lane — same shippers, predictable schedule. I’m home more, and I actually know my week.',
    benefit: 'Home time & predictability',
    accent: '#FF8A00',
  },
  {
    name: 'Sarah Chen',
    role: 'Regional box-truck operator',
    rig: '26-ft box · LTL & partials',
    experience: '6 years',
    quote:
      'No more dead miles between gigs. They built me a route I can plan around — and when a stop went sideways, somebody actually picked up the phone.',
    benefit: 'Steady routes, fewer empty miles',
    accent: '#22D3EE',
  },
  {
    name: 'James Rodriguez',
    role: 'Hotshot owner-operator',
    rig: 'Ram 3500 + gooseneck',
    experience: '9 years',
    quote:
      'They never push me onto a load I don’t want. The broker relationships are clearly real — the moves that fit come to me, not the other way around.',
    benefit: 'The right loads, no pressure',
    accent: '#EF4444',
  },
  {
    name: 'Dave Whitman',
    role: 'Power-only carrier',
    rig: 'Day cab · Power-only',
    experience: '22 years',
    quote:
      'After two dispatchers who treated my truck like a number, this is night and day. A real person who knows my name and how I run.',
    benefit: 'A real relationship',
    accent: '#FF8A00',
  },
]

export default function ResultsPage() {
  return (
    <main className="bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-gray-50 px-4 pb-20 pt-36 lg:px-8">
        <div className="container mx-auto max-w-2xl text-center">
          <h1 className="mb-4 font-clash text-5xl font-bold md:text-6xl">Real carriers. Real partnerships.</h1>
          <p className="text-lg text-gray-600">
            We don’t post a leaderboard of cherry-picked numbers. We’d rather show you the drivers — what they run, and what changed when a
            real dispatcher had their back.
          </p>
        </div>
      </section>

      {/* Carrier Spotlights */}
      <section className="border-y border-gray-200 px-4 py-24 lg:px-8">
        <div className="container mx-auto">
          <ScrollReveal className="mb-12 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Carrier spotlights</p>
            <h2 className="mt-3 font-clash text-4xl font-bold">The people behind the trucks.</h2>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-2">
            {spotlights.map((s, i) => (
              <ScrollReveal key={s.name} delay={i * 0.08}>
                <figure className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-clash text-xl font-bold">{s.name}</p>
                      <p className="mt-1 text-sm font-semibold" style={{ color: s.accent }}>{s.role}</p>
                    </div>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">{s.experience}</span>
                  </div>
                  <p className="mt-2 text-sm text-gray-500">{s.rig}</p>
                  <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-gray-800">&ldquo;{s.quote}&rdquo;</blockquote>
                  <figcaption className="mt-6 border-t border-gray-200 pt-5 text-sm">
                    <span className="text-gray-500">What changed: </span>
                    <span className="font-semibold text-ink">{s.benefit}</span>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-b from-gray-50 to-white px-4 py-24 text-center lg:px-8">
        <div className="container mx-auto max-w-2xl">
          <h2 className="mb-6 font-clash text-4xl font-bold">Want a story like theirs?</h2>
          <Link href="/dispatch" className="inline-block rounded-full bg-ink px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-ink-dark">
            Talk to a dispatcher
          </Link>
        </div>
      </section>
    </main>
  )
}
