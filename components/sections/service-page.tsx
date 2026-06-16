import React from 'react'
import Link from 'next/link'
import { ServiceData } from '@/lib/service-data'
import { FAQAccordion } from '@/components/faq-accordion'
import { ComparisonReveal } from '@/components/comparison-reveal'
import { ScrollReveal } from '@/components/scroll-reveal'

interface ServicePageProps {
  service: ServiceData
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export function ServicePage({ service }: ServicePageProps) {
  const img = `${BASE}/services/${service.id}.jpg`

  const specs = [
    { label: 'Load Capacity', value: service.specs.capacity },
    { label: 'Service Area', value: service.specs.lanes },
    { label: 'Typical Freight', value: service.specs.typical },
    { label: 'Avg Turnaround', value: service.specs.turnAround },
  ]

  return (
    <main className="bg-gray-50">
      {/* Hero — photo stacked on mobile (legible), overlaid on desktop */}
      <section className="relative md:flex md:min-h-[92svh] md:items-center md:overflow-hidden md:bg-gray-100">
        <div className="relative h-[40vh] w-full md:absolute md:inset-0 md:h-full">
          <img
            src={img}
            alt={`${service.name} dispatch — glossy black ${service.name.toLowerCase()} above the clouds`}
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-white/85 via-white/35 to-transparent md:block" />
          <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-white/80 to-transparent md:block" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-gray-50 to-transparent md:hidden" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 pt-8 md:pb-0 md:pt-28 lg:px-8">
          <p
            className="mb-4 inline-block rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em]"
            style={{ color: service.accent, borderColor: `${service.accent}66`, backgroundColor: `${service.accent}14` }}
          >
            {service.subtitle}
          </p>
          <h1 className="max-w-2xl font-clash text-5xl font-bold tracking-tight text-ink md:text-7xl">{service.name}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-700 md:mt-6 md:text-xl">{service.description}</p>

          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3 md:mt-10 md:gap-4">
            {[
              { label: 'Capacity', value: service.specs.capacity },
              { label: 'Service Area', value: service.specs.lanes },
              { label: 'Turnaround', value: service.specs.turnAround },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-gray-200 bg-white p-3 md:border-white/60 md:bg-white/70 md:p-4 md:backdrop-blur-sm">
                <p className="text-[0.6rem] uppercase tracking-widest text-gray-500 md:text-[0.65rem]">{stat.label}</p>
                <p className="mt-1 text-sm font-bold leading-snug md:text-base" style={{ color: service.accent }}>{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 md:mt-10 md:gap-4">
            <Link href="/dispatch" className="rounded-full bg-ink px-6 py-3 font-medium text-white transition-colors hover:bg-ink-dark">
              Talk to a dispatcher
            </Link>
            <a href="#why" className="rounded-full border border-gray-200 bg-white px-6 py-3 font-medium text-gray-800 transition-colors hover:bg-gray-50 md:border-transparent md:bg-white/80 md:backdrop-blur-sm md:hover:bg-white">
              Why it works
            </a>
          </div>
        </div>
      </section>

      {/* The Rig — specs (+ equipment for semis) */}
      <section className="border-y border-gray-200 px-4 py-24 lg:px-8">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="mb-12 font-clash text-4xl font-bold">The rig</h2>
          </ScrollReveal>
          <ScrollReveal>
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {specs.map((s) => (
                <div key={s.label} className="rounded-xl border bg-white p-6" style={{ borderColor: `${service.accent}26` }}>
                  <dt className="text-xs uppercase tracking-widest text-gray-500">{s.label}</dt>
                  <dd className="mt-2 text-lg font-semibold text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>

          {service.equipmentTypes && (
            <ScrollReveal className="mt-10">
              <p className="text-xs uppercase tracking-widest text-gray-500">Equipment we dispatch</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {service.equipmentTypes.map((eq) => (
                  <span
                    key={eq}
                    className="rounded-full border px-4 py-2 text-sm font-semibold text-ink"
                    style={{ borderColor: `${service.accent}55`, backgroundColor: `${service.accent}10` }}
                  >
                    {eq}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Why this works — honest narrative (replaces the old rate calculator) */}
      <section id="why" className="scroll-mt-24 bg-gradient-to-b from-gray-50 to-white px-4 py-24 lg:px-8">
        <div className="container mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="mb-8 font-clash text-4xl font-bold">{service.story.heading}</h2>
          </ScrollReveal>
          <div className="space-y-6">
            {service.story.paragraphs.map((p, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <p className="text-lg leading-relaxed text-gray-700">{p}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What We Handle */}
      <section className="border-y border-gray-200 px-4 py-24 lg:px-8">
        <div className="container mx-auto">
          <ScrollReveal>
            <h2 className="mb-12 font-clash text-4xl font-bold">What we handle</h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
              {service.freightTypes.map((type) => (
                <div
                  key={type}
                  className="rounded-xl border bg-white p-4 text-center transition-colors hover:border-gray-300"
                  style={{ borderColor: `${service.accent}26` }}
                >
                  <p className="text-sm font-semibold text-gray-700">{type}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Comparison */}
      <section className="bg-gradient-to-b from-gray-50 to-white px-4 py-24 lg:px-8">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="mb-4 font-clash text-4xl font-bold">With vs. without</h2>
            <p className="mb-12 text-lg text-gray-600">Why carriers choose a dispatcher over hunting the board alone.</p>
          </ScrollReveal>
          <ComparisonReveal points={service.comparisonPoints} accent={service.accent} />
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-gray-200 px-4 py-24 lg:px-8">
        <div className="container mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="mb-12 font-clash text-4xl font-bold">Straight answers</h2>
          </ScrollReveal>
          <FAQAccordion items={service.faqs} accent={service.accent} />
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white px-4 py-24 lg:px-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: service.accent }} />
        </div>
        <div className="container relative z-10 mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <h2 className="mb-6 font-clash text-4xl font-bold">Ready to talk?</h2>
            <p className="mb-10 text-lg text-gray-600">
              Tell us what you run and where. A real dispatcher will be straight with you about whether we&rsquo;re the right fit — no forced loads, no pressure.
            </p>
            <Link href="/dispatch" className="inline-block rounded-full bg-ink px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-ink-dark">
              Talk to a dispatcher
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Mobile sticky dock */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent p-4 md:hidden">
        <Link href="/dispatch" className="block rounded-full bg-ink px-6 py-3 text-center font-medium text-white">
          Talk to a dispatcher
        </Link>
      </div>
      <div className="h-20 md:hidden" />
    </main>
  )
}
