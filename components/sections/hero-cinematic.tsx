'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

/**
 * HeroCinematic — a single, GPU-smooth scroll hero for desktop AND mobile.
 *
 * No canvas / frame-scrub (that was heavy and janky on desktop). Instead:
 *  - a responsive truck-on-clouds photo with a gentle parallax + micro-zoom
 *    (transform only → buttery on every device), and
 *  - rolling kinetic copy: each line rises into place and the previous line
 *    rises out, with non-overlapping opacity windows so two lines are never
 *    stacked at the same spot (fixes the old crossfade clash).
 *
 * Responsive image via <picture> (only the matching source downloads):
 *  - mobile  → portrait keyframe (truck low, bright sky for legible copy)
 *  - desktop → landscape keyframe
 */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const HERO_DESKTOP = `${BASE}/hero-cinematic.jpg`
const HERO_MOBILE = `${BASE}/hero-mobile.jpg`
const SCROLL_VH = 270

const BEATS = [
  { eyebrow: 'Truck Dispatching', title: 'Premium.\nDispatched.', sub: 'Your miles deserve better rates.' },
  { eyebrow: 'What we do', title: 'We find the loads.\nYou drive the miles.', sub: 'Semis · box trucks · hotshots.' },
  { eyebrow: 'Proven', title: '1,200+ loads booked.\n98% on-time.', sub: 'Around-the-clock dispatch, real rates.' },
]
// Beat centers are spaced so their visible windows never overlap (no clash).
const CENTERS = [0.12, 0.4, 0.66]
const SPAN = 0.2
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

export function HeroCinematic() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgWrapRef = useRef<HTMLDivElement>(null)
  const beatRefs = useRef<(HTMLDivElement | null)[]>([])
  const ctaRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (reduced) return
    const section = sectionRef.current
    if (!section) return

    let raf = 0
    function render() {
      const rect = section!.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      const p = scrollable > 0 ? Math.min(Math.max(-rect.top / scrollable, 0), 1) : 0

      // Gentle parallax + micro-zoom on the photo (GPU transform).
      if (imgWrapRef.current) {
        const e = easeInOut(p)
        imgWrapRef.current.style.transform = `translate3d(0, ${-3 * e}%, 0) scale(${1 + 0.09 * e})`
      }

      // Rolling kinetic copy — only one line visible at a time; it rises through.
      beatRefs.current.forEach((el, i) => {
        if (!el) return
        const d = (p - CENTERS[i]) / SPAN
        el.style.opacity = String(Math.max(0, Math.min(1, 1 - Math.abs(d) * 1.5)))
        el.style.transform = `translateY(${d * -34}px)`
      })

      if (ctaRef.current) {
        const o = Math.max(0, Math.min(1, (p - 0.82) / 0.1))
        ctaRef.current.style.opacity = String(o)
        ctaRef.current.style.transform = `translateY(${(1 - o) * 22}px)`
        ctaRef.current.style.pointerEvents = o > 0.6 ? 'auto' : 'none'
      }

      if (fillRef.current) fillRef.current.style.width = `${p * 100}%`
      if (hintRef.current) hintRef.current.style.opacity = p > 0.02 ? '0' : '1'
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)
    return () => cancelAnimationFrame(raf)
  }, [reduced])

  const picture = (
    <picture className="block h-full w-full">
      <source media="(min-width: 768px)" srcSet={HERO_DESKTOP} />
      <img src={HERO_MOBILE} alt="Glossy black semi-truck floating on a sea of clouds" className="h-full w-full object-cover" fetchPriority="high" />
    </picture>
  )

  // --- Reduced motion: static hero ---
  if (reduced) {
    return (
      <section className="relative h-[100svh] overflow-hidden bg-[#dfe7ef]">
        <div className="absolute inset-0">{picture}</div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/10 to-transparent md:bg-gradient-to-r md:from-white/75 md:to-transparent" />
        <div className="absolute inset-x-0 top-0 px-7 pt-24 md:inset-0 md:flex md:flex-col md:justify-center md:px-[8vw] md:pt-0">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gray-600">Truck Dispatching</p>
          <h1 className="whitespace-pre-line text-5xl font-semibold leading-[1] tracking-tight text-ink md:text-7xl">{'Premium.\nDispatched.'}</h1>
          <p className="mt-4 max-w-md text-lg text-gray-700">Your miles deserve better rates.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/dispatch" className="rounded-full bg-ink px-6 py-3 font-medium text-white">Get Dispatched</Link>
            <a href="#services" className="rounded-full border border-gray-200 bg-white px-6 py-3 font-medium text-gray-800">See Our Rates</a>
          </div>
        </div>
      </section>
    )
  }

  // --- Smooth scroll hero ---
  return (
    <section ref={sectionRef} className="relative" style={{ height: `${SCROLL_VH}vh` }}>
      <div id="hero-stage" className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#dfe7ef]">
        <div ref={imgWrapRef} className="absolute inset-0 will-change-transform">{picture}</div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/10 to-transparent md:bg-gradient-to-r md:from-white/75 md:via-white/15 md:to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/70 to-transparent" />

        <div className="absolute inset-x-0 top-0 px-7 pt-24 md:inset-0 md:flex md:items-center md:px-[8vw] md:pt-0">
          <div className="relative h-56 w-full max-w-xl md:h-72">
            {BEATS.map((b, i) => {
              const Title = (i === 0 ? 'h1' : 'div') as 'h1' | 'div'
              return (
                <div key={i} ref={(el) => { beatRefs.current[i] = el }} className="absolute inset-x-0 top-0" style={{ opacity: 0, willChange: 'opacity, transform' }}>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gray-600" style={{ textShadow: '0 1px 12px rgba(255,255,255,0.9)' }}>{b.eyebrow}</p>
                  <Title className="whitespace-pre-line text-[2.7rem] font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl md:leading-[0.95]" style={{ textShadow: '0 2px 30px rgba(255,255,255,0.85)' }}>{b.title}</Title>
                  <p className="mt-3 max-w-md text-base text-gray-700 md:mt-5 md:text-xl" style={{ textShadow: '0 1px 16px rgba(255,255,255,0.9)' }}>{b.sub}</p>
                </div>
              )
            })}
            <div ref={ctaRef} className="absolute inset-x-0 top-0" style={{ opacity: 0, willChange: 'opacity, transform' }}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-gray-600" style={{ textShadow: '0 1px 12px rgba(255,255,255,0.9)' }}>Stop searching</p>
              <div className="text-[2.7rem] font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl md:leading-[0.95]" style={{ textShadow: '0 2px 30px rgba(255,255,255,0.85)' }}>Start hauling.</div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/dispatch" className="rounded-full bg-ink px-6 py-3 font-medium text-white transition-colors hover:bg-ink-dark">Get Dispatched</Link>
                <a href="#services" className="rounded-full border border-gray-300 bg-white/90 px-6 py-3 font-medium text-gray-800 backdrop-blur-sm transition-colors hover:bg-white md:border-transparent md:bg-white/80">See Our Rates</a>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-7 bottom-8 z-10 h-[2px] bg-black/10 md:inset-x-[8vw]">
          <div ref={fillRef} className="h-full w-0 bg-gradient-to-r from-amber to-ink" style={{ boxShadow: '0 0 10px rgba(255,138,0,0.5)' }} />
        </div>
        <div ref={hintRef} className="absolute bottom-12 left-1/2 z-10 -translate-x-1/2 text-[0.7rem] font-semibold uppercase tracking-[0.4em] text-gray-500 transition-opacity duration-500 md:text-xs">
          Scroll
        </div>
      </div>
    </section>
  )
}
