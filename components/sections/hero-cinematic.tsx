import React from 'react'
import Link from 'next/link'

/**
 * Hero — clean, static image + text (no scroll animation). Responsive photo via
 * <picture>: a portrait keyframe on phones (truck low, bright sky for legible
 * copy) and a landscape keyframe on desktop. Trust-first copy, no rates/stats.
 */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const HERO_DESKTOP = `${BASE}/hero-cinematic.jpg`
const HERO_MOBILE = `${BASE}/hero-mobile.jpg`

export function HeroCinematic() {
  return (
    <section className="relative flex min-h-[92svh] items-start overflow-hidden bg-[#dfe7ef] pt-28 md:items-center md:pt-0">
      <picture className="absolute inset-0 block h-full w-full">
        <source media="(min-width: 768px)" srcSet={HERO_DESKTOP} />
        <img
          src={HERO_MOBILE}
          alt="Glossy black semi-truck resting on a calm sea of clouds"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </picture>

      {/* Legibility scrim: top-down on mobile (copy over bright sky), left-to-right on desktop */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/70 via-white/20 to-transparent md:bg-gradient-to-r md:from-white/80 md:via-white/25 md:to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-7 pb-16 md:px-[8vw] md:pb-0">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gray-600">Truck Dispatching · Since 2016</p>
          <h1 className="font-clash text-[2.9rem] font-bold leading-[1.02] tracking-tight text-ink md:text-7xl md:leading-[0.95]">
            The load board was<br className="hidden sm:block" /> never your friend.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-700 md:text-xl">
            Ten years of honest dispatch. A real person who answers the phone, knows your lanes, and treats your truck like it&rsquo;s
            their own &mdash; no forced loads, no fairy-tale numbers.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/dispatch" className="rounded-full bg-ink px-6 py-3 font-medium text-white transition-colors hover:bg-ink-dark">
              Talk to a dispatcher
            </Link>
            <a
              href="#how-it-works"
              className="rounded-full border border-gray-300 bg-white/90 px-6 py-3 font-medium text-gray-800 backdrop-blur-sm transition-colors hover:bg-white"
            >
              See how it works
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
