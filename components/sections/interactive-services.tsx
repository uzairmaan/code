import React from 'react'
import Link from 'next/link'
import { ScrollReveal } from '@/components/scroll-reveal'

const services = [
  {
    id: 'semis',
    name: 'Semi-Trucks',
    color: '#FF8A00',
    blurb: 'Long-haul OTR for dry van, reefer, flatbed, stepdeck, and power-only.',
    benefit: 'Steady miles on lanes we know',
    icon: (
      <svg viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-10 w-14">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 5h16v12H2zM18 9h6l4 4v4h-10M7 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM23 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
      </svg>
    ),
  },
  {
    id: 'box-trucks',
    name: '26-ft Box Trucks',
    color: '#22D3EE',
    blurb: 'Regional runs and LTL freight for non-CDL box trucks.',
    benefit: 'Consistent routes, fewer empty miles',
    icon: (
      <svg viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-10 w-14">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 4h18v13H2zM20 9h5l3 4v4h-8M8 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM24 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 8h10" />
      </svg>
    ),
  },
  {
    id: 'hotshots',
    name: 'Hotshots',
    color: '#EF4444',
    blurb: 'Expedited, time-critical freight for gooseneck and flatbed trailers.',
    benefit: 'Brokers who don’t call strangers',
    icon: (
      <svg viewBox="0 0 32 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="h-10 w-14">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 8h10v7H2zM12 10h5l3-5h4M12 15h16v-3M9 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM21 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM25.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
      </svg>
    ),
  },
]

export function InteractiveServices() {
  return (
    <section className="bg-gray-50 px-4 py-28 lg:px-8" id="services">
      <div className="container mx-auto">
        <ScrollReveal className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">What we dispatch</p>
            <h2 className="mt-3 font-clash text-4xl font-bold md:text-5xl">Pick your lane.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-gray-600">
            Three lanes, one promise: your truck never sits. A dedicated dispatcher, no forced loads, no games.
          </p>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, idx) => (
            <ScrollReveal key={service.id} delay={idx * 0.1}>
              <Link
                href={`/services/${service.id}`}
                className="group flex h-full min-h-[20rem] flex-col rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div style={{ color: service.color }}>{service.icon}</div>
                <h3 className="mt-6 font-clash text-2xl font-bold">{service.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{service.blurb}</p>
                <div className="mt-auto flex items-end justify-between pt-8">
                  <p className="text-sm font-semibold" style={{ color: service.color }}>{service.benefit}</p>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-gray-500 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
