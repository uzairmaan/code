'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/scroll-reveal'

const dedicatedLanes = [
  {
    id: 'regional-produce',
    name: 'Regional Produce Routes',
    description: 'Consistent weekly runs between the Southeast and Northeast produce hubs. Same broker, same lane, predictable paydays.',
    benefit: 'Weekly recurring freight',
    color: '#FF8A00',
  },
  {
    id: 'automotive-parts',
    name: 'Automotive Parts Lanes',
    description: 'Just-in-time automotive supplier freight. Detroit to regional plants. Known pickup/delivery windows, established loads.',
    benefit: 'Reliable automotive demand',
    color: '#22D3EE',
  },
  {
    id: 'retail-replenishment',
    name: 'Retail Distribution Lanes',
    description: 'Regional DC-to-store replenishment routes. Predictable schedules, fast unloads, steady volume.',
    benefit: 'Predictable cycles',
    color: '#A78BFA',
  },
  {
    id: 'food-beverage',
    name: 'Food & Beverage Lanes',
    description: 'Established routes for regional food distributors. Temperature-controlled or standard. Same customers, repeat business.',
    benefit: 'Steady lane frequency',
    color: '#10B981',
  },
]

export function DedicatedLanes() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section className="relative overflow-hidden bg-gray-50 px-4 py-28 lg:px-8">
      <div className="container mx-auto">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Your advantage</p>
          <h2 className="mt-3 max-w-2xl font-clash text-4xl font-bold md:text-5xl">
            Dedicated lanes. Repeat business.
          </h2>
          <p className="mt-4 max-w-xl text-gray-600">
            Instead of hunting loads every day, you run established routes. Same broker, same shipper, same paydays. We've built these relationships. You just drive.
          </p>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mt-16">
          {dedicatedLanes.map((lane, idx) => (
            <ScrollReveal key={lane.id} delay={idx * 0.1}>
              <motion.div
                className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 h-full flex flex-col hover:border-gray-300 transition-colors"
                style={{
                  borderColor: hoveredId === lane.id ? lane.color : 'rgba(0,0,0,0.08)',
                }}
                onMouseEnter={() => setHoveredId(lane.id)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={{ y: -4 }}
              >
                {hoveredId === lane.id && (
                  <motion.div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `linear-gradient(135deg, ${lane.color}08, ${lane.color}02)`,
                    }}
                  />
                )}

                <div
                  className="w-2 h-10 rounded-full"
                  style={{ backgroundColor: lane.color, opacity: hoveredId === lane.id ? 1 : 0.6 }}
                />

                <h3 className="mt-4 font-clash font-bold text-lg">{lane.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 flex-grow">{lane.description}</p>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs font-semibold" style={{ color: lane.color }}>
                    {lane.benefit}
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-16 rounded-xl bg-white border border-gray-200 p-8 lg:p-10">
          <ScrollReveal>
            <h3 className="font-clash text-2xl font-bold">How dedicated lanes work</h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="font-semibold text-amber">Step 1: Your Profile</p>
                <p className="mt-2 text-sm text-gray-600">Tell us your equipment, preferred region, and route preferences. We listen.</p>
              </div>
              <div>
                <p className="font-semibold text-amber">Step 2: We Source Lanes</p>
                <p className="mt-2 text-sm text-gray-600">Our dispatcher hunts established freight routes that match your profile and are repeatable.</p>
              </div>
              <div>
                <p className="font-semibold text-amber">Step 3: Regular Freight</p>
                <p className="mt-2 text-sm text-gray-600">You run the same lane weekly or regularly. Shipper knows you. No surprises. Predictable.</p>
              </div>
              <div>
                <p className="font-semibold text-amber">Step 4: Better Income</p>
                <p className="mt-2 text-sm text-gray-600">Fewer empty miles, fewer broker drama, fewer unexpected problems. More time hauling, less time hunting.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
