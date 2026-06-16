import React from 'react'
import { PhoneCall, ShieldCheck, ReceiptText, Headset } from 'lucide-react'
import { ScrollReveal } from '@/components/scroll-reveal'

const pillars = [
  {
    icon: PhoneCall,
    title: '24/7 Dedicated Dispatch',
    body: 'Your dispatcher is on the clock — calls answered and problems solved while you focus on the road, not the phone.',
  },
  {
    icon: ShieldCheck,
    title: 'No Forced Loads',
    body: 'You see the details before you commit. You accept or you pass. We respect your judgment, every single time.',
  },
  {
    icon: ReceiptText,
    title: 'Fair Settlement',
    body: 'Fast, clean paperwork and nothing hidden. No mysterious deductions — everything on the table.',
  },
  {
    icon: Headset,
    title: 'A Real Dispatcher',
    body: 'Someone who knows detention, lumpers, HOS reality, and broker relationships. A person who picks up — not a bot.',
  },
]

export function TrustPillars() {
  return (
    <section id="trust" className="border-y border-gray-200 bg-white px-4 py-24 lg:px-8">
      <div className="container mx-auto">
        <ScrollReveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Ten years in dispatch</p>
          <h2 className="mt-3 font-clash text-3xl font-bold md:text-4xl">Built on trust, not empty promises.</h2>
          <p className="mt-4 leading-relaxed text-gray-600">
            You&rsquo;ve heard the pitches &mdash; flat fees, magic loads, &ldquo;we&rsquo;ll double your revenue.&rdquo; We&rsquo;re not that.
            Here&rsquo;s what you actually get when a real dispatcher has your back.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-gray-200 bg-gray-50 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink text-white">
                  <p.icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-clash text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{p.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
