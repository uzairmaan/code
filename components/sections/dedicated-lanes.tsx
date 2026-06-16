import React from 'react'
import { ScrollReveal } from '@/components/scroll-reveal'

const lanes = [
  { title: 'Regional Produce', body: 'California to Arizona and back, weekly shipments on a route you already know. Seasonal, steady, plannable.' },
  { title: 'Automotive Parts', body: 'Supplier to manufacturer, daily and weekly frequency. Tight windows, reliable freight, repeat brokers.' },
  { title: 'Retail Distribution', body: 'Warehouse to store network. Consistent volume and predictable turnaround you can build a week around.' },
  { title: 'Food & Beverage', body: 'Supplier routes with temperature control, repeat brokers, and steady year-round demand.' },
]

const steps = [
  { n: '01', title: 'We learn your routes', body: 'Your preferred lanes, your equipment, and your home time.' },
  { n: '02', title: 'We build the relationships', body: 'We connect with the shippers and brokers running those lanes.' },
  { n: '03', title: 'You get repeat freight', body: 'Load options from the same brokers, the same routes — not random hunts.' },
  { n: '04', title: 'Your week gets predictable', body: 'You plan your miles, your fuel, and your home time around freight you can count on.' },
]

export function DedicatedLanes() {
  return (
    <section id="lanes" className="bg-gray-50 px-4 py-28 lg:px-8">
      <div className="container mx-auto">
        <ScrollReveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Dedicated lanes</p>
          <h2 className="mt-3 font-clash text-4xl font-bold md:text-5xl">Predictable freight, not load-board roulette.</h2>
          <p className="mt-4 leading-relaxed text-gray-600">
            A lane isn&rsquo;t a one-off. It&rsquo;s a shipper you know, running freight you can plan around. No hunts. No surprises. Just
            a route that repeats.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {lanes.map((l, i) => (
            <ScrollReveal key={l.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-gray-200 bg-white p-6">
                <h3 className="font-clash text-lg font-bold">{l.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{l.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-20 max-w-xl">
          <h3 className="font-clash text-2xl font-bold md:text-3xl">How dedicated lanes work</h3>
        </ScrollReveal>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <ScrollReveal key={s.n} delay={i * 0.08}>
              <div>
                <span className="font-mono text-sm text-amber">{s.n}</span>
                <h4 className="mt-1 font-clash text-lg font-bold">{s.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
