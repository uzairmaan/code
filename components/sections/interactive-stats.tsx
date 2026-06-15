'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/scroll-reveal'

const trustPillars = [
  {
    title: '24/7 Dedicated Dispatch',
    description: 'Your dispatcher is on the clock. Phone calls answered, problems solved while you focus on the road. No voicemail tag-team.',
    icon: '📞',
    color: '#FF8A00',
  },
  {
    title: 'No Forced Loads',
    description: 'You see the load details before you commit. Real rates, realistic pickups. Your experience matters—we respect your judgment.',
    icon: '✋',
    color: '#22D3EE',
  },
  {
    title: 'Fair Settlement',
    description: 'Fast, clean paperwork and no mysterious deductions. Settlements land within the window you expect. Everything is on the table, nothing buried in the fine print.',
    icon: '💰',
    color: '#A78BFA',
  },
  {
    title: 'Real Dispatcher Expertise',
    description: 'Your dispatcher knows detention, lumper situations, HOS reality, and broker relationships. Not a bot. A person who gets trucking.',
    icon: '🚛',
    color: '#10B981',
  },
]

export function InteractiveStats() {
  return (
    <section className="border-y border-gray-200 bg-white px-4 py-24 lg:px-8">
      <div className="container mx-auto">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Ten years in dispatch</p>
          <h2 className="mt-3 max-w-2xl font-clash text-3xl font-bold md:text-4xl">
            Built on trust, not empty promises
          </h2>
          <p className="mt-4 max-w-xl text-gray-600">
            A decade working freight has taught us what actually matters to a professional hauler — and what to never promise. Here's where we stand.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustPillars.map((pillar, idx) => (
            <ScrollReveal key={pillar.title} delay={idx * 0.1}>
              <motion.div
                className="rounded-xl border border-gray-200 bg-gray-50 p-6 hover:border-gray-300 transition-colors"
                whileHover={{ y: -4 }}
              >
                <div className="text-3xl">{pillar.icon}</div>
                <h3 className="mt-4 font-clash font-bold text-lg">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{pillar.description}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
