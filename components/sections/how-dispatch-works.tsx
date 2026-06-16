import React from 'react'
import { UserRound, PhoneCall, Truck, RefreshCw } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

const steps = [
  {
    number: '01',
    title: 'We get to know you',
    description: 'Tell us your truck, your lanes, and your home time. We learn how you run — not just your MC/DOT number.',
    Icon: UserRound,
  },
  {
    number: '02',
    title: 'We work the phones',
    description: 'Your dispatcher works the broker relationships we’ve built over ten years to line up freight that fits.',
    Icon: PhoneCall,
  },
  {
    number: '03',
    title: 'You drive',
    description: 'You see every load and decide. Run it with 24/7 support — check calls, detention, and lumpers, handled.',
    Icon: Truck,
  },
  {
    number: '04',
    title: 'You keep rolling',
    description: 'Clean paperwork, fast settlements, and a dispatcher who picks up the moment something goes sideways.',
    Icon: RefreshCw,
  },
]

export function HowDispatchWorks() {
  return (
    <section className="bg-gray-50 px-4 py-28 lg:px-8" id="how-it-works">
      <div className="container mx-auto">
        <ScrollReveal className="mb-16 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">The process</p>
          <h2 className="mt-3 font-clash text-4xl font-bold md:text-5xl">
            From the first call to the open road, <span className="text-gray-500">in four moves.</span>
          </h2>
        </ScrollReveal>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <ScrollReveal key={step.number} delay={idx * 0.1}>
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber/30 bg-gray-100 text-amber">
                  <step.Icon className="h-6 w-6" strokeWidth={1.6} />
                </div>
                <span className="font-mono text-xs text-gray-400">{step.number}</span>
                <h3 className="mt-1 font-clash text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{step.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
