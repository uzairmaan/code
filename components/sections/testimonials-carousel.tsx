import React from 'react'
import { ScrollReveal } from '@/components/scroll-reveal'

const testimonials = [
  {
    name: 'Marcus Johnson',
    detail: '2018 Freightliner Cascadia · Dry van · Semi',
    quote:
      "I don't hunt load boards anymore. My dispatcher checks in, knows what I run, and finds freight that fits. It's like having someone in my corner who actually knows the business.",
  },
  {
    name: 'Sarah Chen',
    detail: '26-ft box · Regional · Box truck',
    quote:
      'No more feast or famine. They built me a regional route I can plan my week around — and when a stop went sideways, somebody actually picked up the phone.',
  },
  {
    name: 'James Rodriguez',
    detail: 'Ram 3500 + gooseneck · Hotshot',
    quote:
      "They never push me onto a load I don't want. The freight that fits comes to me, and the broker relationships are clearly real. That's all I ever wanted from a dispatcher.",
  },
]

export function TestimonialsCarousel() {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 px-4 py-28 lg:px-8">
      <div className="container mx-auto">
        <ScrollReveal className="mb-14 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Straight from the cab</p>
          <h2 className="mt-3 font-clash text-4xl font-bold md:text-5xl">What carriers actually say.</h2>
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                <div className="mb-5 text-amber" aria-hidden>
                  ★★★★★
                </div>
                <blockquote className="text-lg leading-relaxed text-gray-800">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-6 border-t border-gray-200 pt-5">
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="mt-1 text-sm text-gray-500">{t.detail}</p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
