'use client'

import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

/**
 * HeroCinematic — two tailored heroes that never both mount:
 *
 *  - Desktop (≥768px): the scroll-scrubbed canvas frame sequence (140 Higgsfield
 *    frames, easeOut dolly push-in) with part-anchored callouts.
 *  - Mobile (<768px): a lightweight, gentle, *legible* hero — a portrait keyframe
 *    (truck floating low on the clouds, vast bright sky above) with a soft
 *    scroll-driven drift/scale and copy set in the bright sky. No 48 MB frame
 *    preload on phones; just one 92 KB image.
 *
 * The device is resolved on mount, so the heavy canvas effect only runs on
 * desktop. prefers-reduced-motion gets a static poster.
 */

const FRAME_COUNT = 140
const SCROLL_VH = 300
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const framePath = (i: number) => `${BASE}/frames/hero/frame_${String(i).padStart(4, '0')}.jpg`
const POSTER = `${BASE}/hero-cinematic.jpg`
const HERO_MOBILE = `${BASE}/hero-mobile.jpg`

// --- Push-in transform constants — MUST mirror scripts/gen-hero-frames.py ---
const SRC_W = 2752, SRC_H = 1536
const OUT_AR = 2048 / 1152
const ZOOM_START = 1.06, ZOOM_END = 1.34
const FOCAL_X = 0.55, FOCAL_Y = 0.62
const DRIFT = 0.7
const MINWH = Math.min(SRC_W, SRC_H * OUT_AR)
const easeOut = (t: number) => 1 - (1 - t) ** 3

const FADE = 0.07
function band(p: number, s: number, e: number) {
  if (p <= s) return p >= s - FADE ? (p - (s - FADE)) / FADE : 0
  if (p >= e) return p <= e + FADE ? 1 - (p - e) / FADE : 0
  return 1
}

// Desktop callouts: anchor in normalized SOURCE-image coords; dx/dy = label offset.
const CALLOUTS = [
  { sx: 0.405, sy: 0.705, kicker: '24/7', label: 'Always-on dispatch', dx: -185, dy: 44, in: 0.18, out: 0.45 },
  { sx: 0.560, sy: 0.400, kicker: 'Hands-off', label: 'You just drive', dx: -195, dy: -70, in: 0.37, out: 0.63 },
  { sx: 0.612, sy: 0.800, kicker: 'Proven', label: '1,200+ loads booked', dx: -160, dy: 40, in: 0.56, out: 0.82 },
]
const SAFE_TOP = 120
const SAFE_BOTTOM = 110

// Mobile hero: gentle beats set in the bright sky above the truck.
const MOB_SCROLL_VH = 230
const MOB_BEATS = [
  { text: 'Premium.\nDispatched.', sub: 'Your miles deserve better rates.', in: 0.0, out: 0.34 },
  { text: 'We find the loads.\nYou drive the miles.', sub: 'Semis · box trucks · hotshots.', in: 0.37, out: 0.67 },
]
const MOB_CTA_IN = 0.72

export function HeroCinematic() {
  // desktop refs
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const headlineRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const calloutRefs = useRef<(HTMLDivElement | null)[]>([])
  const leaderRefs = useRef<(HTMLSpanElement | null)[]>([])
  const labelRefs = useRef<(HTMLDivElement | null)[]>([])
  const fillRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  // mobile refs
  const mobSectionRef = useRef<HTMLElement>(null)
  const mobImgRef = useRef<HTMLImageElement>(null)
  const mobBeatRefs = useRef<(HTMLDivElement | null)[]>([])
  const mobCtaRef = useRef<HTMLDivElement>(null)
  const mobHintRef = useRef<HTMLDivElement>(null)

  const [reduced, setReduced] = useState(false)
  const [mobile, setMobile] = useState<boolean | null>(null)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => setMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // --- Desktop canvas scrub effect (only when desktop) ---
  useEffect(() => {
    if (reduced || mobile !== false) return
    const canvas = canvasRef.current
    const section = sectionRef.current
    if (!canvas || !section) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const images: HTMLImageElement[] = []
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image()
      img.src = framePath(i + 1)
      images[i] = img
    }

    let painted = -1
    function draw(index: number): boolean {
      const img = images[index]
      if (!img || !img.complete || !img.naturalWidth) return false
      const cw = canvas!.clientWidth, ch = canvas!.clientHeight
      const ir = img.naturalWidth / img.naturalHeight, cr = cw / ch
      let dw: number, dh: number, dx: number, dy: number
      if (ir > cr) { dh = ch; dw = ch * ir; dx = (cw - dw) / 2; dy = 0 }
      else { dw = cw; dh = cw / ir; dx = 0; dy = (ch - dh) / 2 }
      ctx!.fillStyle = '#e9edf2'
      ctx!.fillRect(0, 0, cw, ch)
      ctx!.drawImage(img, dx, dy, dw, dh)
      return true
    }
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas!.width = canvas!.clientWidth * dpr
      canvas!.height = canvas!.clientHeight * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      painted = -1
    }

    let raf = 0
    function render() {
      const rect = section!.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      const p = scrollable > 0 ? Math.min(Math.max(-rect.top / scrollable, 0), 1) : 0

      const idx = Math.min(FRAME_COUNT - 1, Math.floor(p * (FRAME_COUNT - 1)))
      if (idx !== painted) { if (draw(idx)) painted = idx }

      if (headlineRef.current) {
        const o = band(p, 0, 0.16)
        headlineRef.current.style.opacity = String(o)
        headlineRef.current.style.transform = `translateY(${(1 - o) * 22}px)`
      }
      if (ctaRef.current) {
        const o = band(p, 0.82, 1.0)
        ctaRef.current.style.opacity = String(o)
        ctaRef.current.style.transform = `translateY(${(1 - o) * 22}px)`
        ctaRef.current.style.pointerEvents = o > 0.6 ? 'auto' : 'none'
      }

      const e = easeOut(p)
      const zoom = ZOOM_START + (ZOOM_END - ZOOM_START) * e
      const cw = MINWH / zoom, ch = cw / OUT_AR
      const fx = (0.5 + (FOCAL_X - 0.5) * DRIFT * e) * SRC_W
      const fy = (0.5 + (FOCAL_Y - 0.5) * DRIFT * e) * SRC_H
      const left = Math.min(Math.max(fx - cw / 2, 0), SRC_W - cw)
      const top = Math.min(Math.max(fy - ch / 2, 0), SRC_H - ch)
      const vw = canvas!.clientWidth, vh = canvas!.clientHeight
      const fir = OUT_AR, fcr = vw / vh
      let fdw: number, fdh: number, fdx: number, fdy: number
      if (fir > fcr) { fdh = vh; fdw = vh * fir; fdx = (vw - fdw) / 2; fdy = 0 }
      else { fdw = vw; fdh = vw / fir; fdx = 0; fdy = (vh - fdh) / 2 }

      calloutRefs.current.forEach((el, i) => {
        if (!el) return
        const c = CALLOUTS[i]
        const ox = (c.sx * SRC_W - left) / cw
        const oy = (c.sy * SRC_H - top) / ch
        const x = fdx + ox * fdw
        const y = fdy + oy * fdh
        el.style.transform = `translate(${x}px, ${y}px)`
        el.style.opacity = String(band(p, c.in, c.out))
        const lx = c.dx
        let ly = c.dy
        const lo = SAFE_TOP - y
        const hi = vh - SAFE_BOTTOM - y
        if (ly < lo) ly = lo
        if (hi > lo && ly > hi) ly = hi
        const lbl = labelRefs.current[i]
        const ldr = leaderRefs.current[i]
        if (lbl) lbl.style.transform = `translate(${lx}px, ${ly}px)`
        if (ldr) {
          ldr.style.width = `${Math.hypot(lx, ly)}px`
          ldr.style.transform = `rotate(${Math.atan2(ly, lx)}rad)`
        }
      })

      if (fillRef.current) fillRef.current.style.width = `${p * 100}%`
      if (hintRef.current) hintRef.current.style.opacity = p > 0.02 ? '0' : '1'
      raf = requestAnimationFrame(render)
    }

    resize()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduced, mobile])

  // --- Mobile gentle motion effect (only when mobile) ---
  useEffect(() => {
    if (reduced || mobile !== true) return
    const section = mobSectionRef.current
    const img = mobImgRef.current
    if (!section || !img) return

    let raf = 0
    function render() {
      const rect = section!.getBoundingClientRect()
      const scrollable = rect.height - window.innerHeight
      const p = scrollable > 0 ? Math.min(Math.max(-rect.top / scrollable, 0), 1) : 0

      // Gentle, calm motion: a slow rise + a barely-there zoom.
      img!.style.transform = `translateY(${-5 * p}%) scale(${1 + 0.06 * p})`

      mobBeatRefs.current.forEach((el, i) => {
        if (!el) return
        const o = band(p, MOB_BEATS[i].in, MOB_BEATS[i].out)
        el.style.opacity = String(o)
        el.style.transform = `translateY(${(1 - o) * 16}px)`
      })
      if (mobCtaRef.current) {
        const o = Math.max(0, Math.min(1, (p - MOB_CTA_IN) / (1 - MOB_CTA_IN)))
        mobCtaRef.current.style.opacity = String(o)
        mobCtaRef.current.style.transform = `translateY(${(1 - o) * 16}px)`
        mobCtaRef.current.style.pointerEvents = o > 0.6 ? 'auto' : 'none'
      }
      if (mobHintRef.current) mobHintRef.current.style.opacity = p > 0.02 ? '0' : '1'
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)
    return () => cancelAnimationFrame(raf)
  }, [reduced, mobile])

  // --- Reduced-motion: static poster, no pin ---
  if (reduced) {
    return (
      <section className="relative h-[100svh] overflow-hidden bg-gray-100">
        <img src={HERO_MOBILE} alt="Glossy black semi-truck above the clouds" className="absolute inset-0 h-full w-full object-cover sm:hidden" />
        <img src={POSTER} alt="" aria-hidden className="absolute inset-0 hidden h-full w-full object-cover sm:block" />
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/60 to-transparent" />
        <div className="relative z-10 px-7 pt-24 sm:px-[8vw]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gray-600">Truck Dispatching</p>
          <h1 className="whitespace-pre-line text-5xl font-semibold leading-[0.95] tracking-tight text-ink sm:text-7xl">{'Premium.\nDispatched.'}</h1>
          <p className="mt-4 max-w-md text-lg text-gray-700">Your miles deserve better rates.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/dispatch" className="rounded-full bg-ink px-6 py-3 font-medium text-white">Get Dispatched</Link>
            <a href="#services" className="rounded-full border border-gray-200 bg-white px-6 py-3 font-medium text-gray-800">See Our Rates</a>
          </div>
        </div>
      </section>
    )
  }

  // --- Mobile hero (also the SSR / pre-resolve default) ---
  if (mobile !== false) {
    return (
      <section ref={mobSectionRef} className="relative" style={{ height: `${MOB_SCROLL_VH}vh` }}>
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#dfe7ef]">
          <img ref={mobImgRef} src={HERO_MOBILE} alt="Glossy black semi-truck floating on a sea of clouds" className="absolute inset-0 h-full w-full object-cover will-change-transform" fetchPriority="high" />
          {/* soft scrim keeps the sky bright where the copy sits */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-3/5 bg-gradient-to-b from-white/55 via-white/15 to-transparent" />

          {/* Copy in the bright sky */}
          <div className="absolute inset-x-0 top-0 px-7 pt-24">
            <div className="relative h-44">
              {MOB_BEATS.map((b, i) => (
                <div key={i} ref={(el) => { mobBeatRefs.current[i] = el }} className="absolute inset-x-0" style={{ opacity: 0, willChange: 'opacity, transform' }}>
                  <h1 className="whitespace-pre-line text-[2.7rem] font-semibold leading-[1.02] tracking-tight text-ink" style={{ textShadow: '0 1px 18px rgba(255,255,255,0.85)' }}>{b.text}</h1>
                  <p className="mt-3 text-base text-gray-700" style={{ textShadow: '0 1px 14px rgba(255,255,255,0.9)' }}>{b.sub}</p>
                </div>
              ))}
              {/* Final CTA */}
              <div ref={mobCtaRef} className="absolute inset-x-0" style={{ opacity: 0, willChange: 'opacity, transform' }}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-gray-600">Stop searching</p>
                <h2 className="text-[2.7rem] font-semibold leading-[1.02] tracking-tight text-ink" style={{ textShadow: '0 1px 18px rgba(255,255,255,0.85)' }}>Start hauling.</h2>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/dispatch" className="rounded-full bg-ink px-6 py-3 font-medium text-white">Get Dispatched</Link>
                  <a href="#services" className="rounded-full border border-gray-300 bg-white/90 px-6 py-3 font-medium text-gray-800 backdrop-blur-sm">See Our Rates</a>
                </div>
              </div>
            </div>
          </div>

          <div ref={mobHintRef} className="absolute bottom-9 left-1/2 z-10 -translate-x-1/2 text-[0.7rem] font-semibold uppercase tracking-[0.4em] text-gray-500 transition-opacity duration-500">
            Scroll
          </div>
        </div>
      </section>
    )
  }

  // --- Desktop cinematic scroll-scrub hero ---
  return (
    <section ref={sectionRef} className="relative" style={{ height: `${SCROLL_VH}vh` }}>
      <div id="hero-stage" className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${POSTER})` }} />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" style={{ pointerEvents: 'none' }} />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/70 via-white/5 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/80 to-transparent" />

        <div className="pointer-events-none absolute inset-0 hidden md:block">
          {CALLOUTS.map((c, i) => (
            <div key={i} ref={(el) => { calloutRefs.current[i] = el }} className="absolute left-0 top-0" style={{ opacity: 0, willChange: 'transform, opacity' }}>
              <span className="absolute -ml-[5px] -mt-[5px] block h-[10px] w-[10px] rounded-full bg-amber" style={{ boxShadow: '0 0 0 4px rgba(255,138,0,0.22), 0 0 12px rgba(255,138,0,0.6)' }} />
              <span ref={(el) => { leaderRefs.current[i] = el }} className="absolute left-0 top-0 h-px origin-left bg-ink/40" />
              <div ref={(el) => { labelRefs.current[i] = el }} className="absolute left-0 top-0">
                <div style={{ transform: 'translate(-100%, -50%)' }}>
                  <div className="whitespace-nowrap text-right text-xs font-semibold uppercase tracking-[0.3em] text-amber-dark" style={{ textShadow: '0 1px 12px rgba(255,255,255,0.9)' }}>{c.kicker}</div>
                  <div className="whitespace-nowrap text-right text-2xl font-semibold tracking-tight text-ink md:text-3xl" style={{ textShadow: '0 1px 18px rgba(255,255,255,0.95)' }}>{c.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-0 flex flex-col justify-center px-8 md:px-[8vw]">
          <div ref={headlineRef} className="max-w-xl" style={{ opacity: 0, willChange: 'opacity, transform' }}>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-gray-600">Truck Dispatching</p>
            <h1 className="whitespace-pre-line text-5xl font-semibold leading-[0.95] tracking-tight text-ink md:text-7xl" style={{ textShadow: '0 2px 40px rgba(255,255,255,0.85)' }}>{'Premium.\nDispatched.'}</h1>
            <p className="mt-5 max-w-md text-lg text-gray-600 md:text-xl" style={{ textShadow: '0 1px 20px rgba(255,255,255,0.9)' }}>Your miles deserve better rates.</p>
          </div>

          <div ref={ctaRef} className="absolute max-w-xl px-8 md:px-[8vw]" style={{ left: 0, opacity: 0, willChange: 'opacity, transform' }}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gray-600">Stop searching</p>
            <div className="text-5xl font-semibold leading-[0.95] tracking-tight text-ink md:text-7xl" style={{ textShadow: '0 2px 40px rgba(255,255,255,0.85)' }}>Start hauling.</div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/dispatch" className="rounded-full bg-ink px-6 py-3 font-medium text-white transition-colors hover:bg-ink-dark">Get Dispatched</Link>
              <a href="#services" className="rounded-full bg-white/80 px-6 py-3 font-medium text-gray-800 backdrop-blur-sm transition-colors hover:bg-white">See Our Rates</a>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-8 bottom-8 z-10 h-[2px] bg-black/10 md:inset-x-[8vw]">
          <div ref={fillRef} className="h-full w-0 bg-gradient-to-r from-amber to-ink" style={{ boxShadow: '0 0 10px rgba(255,138,0,0.5)' }} />
        </div>
        <div ref={hintRef} className="absolute bottom-12 left-1/2 z-10 -translate-x-1/2 text-xs font-semibold uppercase tracking-[0.4em] text-gray-500 transition-opacity duration-500">
          Scroll
        </div>
      </div>
    </section>
  )
}
