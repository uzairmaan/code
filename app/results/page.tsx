'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { TestimonialsCarousel } from '@/components/sections/testimonials-carousel'

const carrierSpotlights = [
  {
    name: 'Marcus Johnson',
    truck: 'Semi',
    equipment: 'Dry Van',
    experience: '12 years OTR',
    story: 'Was burning out with spot rate hunting. Now runs a consistent regional route with predictable home time.',
    highlight: 'Solid work, professional shippers',
  },
  {
    name: 'Sarah Chen',
    truck: 'Box',
    equipment: '26-ft Box',
    experience: '8 years local/regional',
    story: 'Wanted more consistent loads closer to home. Dispatcher found her a supply chain route that books every week.',
    highlight: 'Reliable weekly pattern',
  },
  {
    name: 'James Rodriguez',
    truck: 'Hotshot',
    equipment: 'Gooseneck',
    experience: '15 years expedited',
    story: 'Knew the hotshot brokers personally, but managing the calls 24/7 wore him out. Dispatcher now handles all the legwork.',
    highlight: 'Same loads, peace of mind',
  },
  {
    name: 'David Thompson',
    truck: 'Semi',
    equipment: 'Reefer',
    experience: '20 years produce lanes',
    story: 'Reefer freight is seasonal and brutal on shippers. FreightFlow built him a mixed lane strategy to smooth out the peaks.',
    highlight: 'Less seasonal stress',
  },
  {
    name: 'Michelle Anderson',
    truck: 'Box',
    equipment: 'Sprinter Van',
    experience: '5 years',
    story: 'New to the industry, was intimidated by negotiations. Now her dispatcher handles broker calls. She focuses on driving.',
    highlight: 'No more broker headaches',
  },
  {
    name: 'Frank Lopez',
    truck: 'Semi',
    equipment: 'Flatbed',
    experience: '18 years specialized freight',
    story: 'Flatbed rates were dropping. Dispatcher steered him toward construction supply lane where rates stay solid.',
    highlight: 'Smart lane switching',
  },
]

const filters = ['All', 'Semi', 'Box', 'Hotshot']

export default function ResultsPage() {
  const [selectedFilter, setSelectedFilter] = useState('All')

  const filteredSpotlights = carrierSpotlights.filter(
    (spotlight) => selectedFilter === 'All' || spotlight.truck === selectedFilter
  )

  return (
    <main className="bg-gray-50">
      {/* Hero */}
      <section className="pt-36 pb-20 px-4 bg-gradient-to-b from-white to-gray-50">
        <motion.div
          className="container mx-auto text-center max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-6xl font-clash font-bold mb-4">Real Carriers. Real Success.</h1>
          <p className="text-lg text-gray-600">
            Hear from owner-operators who ditched the load board hunting and took control back.
          </p>
        </motion.div>
      </section>

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* Carrier Spotlights */}
      <section className="py-24 px-4 border-y border-gray-200">
        <div className="container mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-clash font-bold mb-4">Carrier Spotlights</h2>
            <p className="text-gray-600">Real carriers on FreightFlow. Doing it differently.</p>
          </motion.div>

          {/* Filters */}
          <div className="flex justify-center gap-3 mb-8 flex-wrap">
            {filters.map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className="px-4 py-2 rounded-lg border-2 transition-all text-sm font-semibold"
                animate={{
                  borderColor: selectedFilter === filter ? '#FF8A00' : 'rgba(0,0,0,0.12)',
                  backgroundColor: selectedFilter === filter ? 'rgba(255,138,0,0.1)' : 'transparent',
                }}
              >
                {filter}
              </motion.button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
            layout
          >
            {filteredSpotlights.map((spotlight, idx) => (
              <motion.div
                key={`${spotlight.name}-${idx}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.05 }}
                className="glass rounded-lg p-6 border border-gray-200 hover:border-amber/50 transition cursor-pointer group"
                whileHover={{ borderColor: '#FF8A00', scale: 1.02 }}
              >
                <div className="space-y-4">
                  {/* Name & Title */}
                  <div>
                    <p className="text-sm font-bold text-amber">{spotlight.truck} • {spotlight.equipment}</p>
                    <h3 className="font-clash text-xl font-bold mt-1">{spotlight.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{spotlight.experience}</p>
                  </div>

                  {/* Story */}
                  <p className="text-sm leading-relaxed text-gray-700">"{spotlight.story}"</p>

                  {/* Highlight */}
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm font-semibold text-amber">→ {spotlight.highlight}</p>
                  </div>
                </div>

                {/* Hover indicator */}
                <motion.div
                  className="absolute inset-0 rounded-lg border border-amber opacity-0 pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.2 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white text-center">
        <motion.div
          className="container mx-auto max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-clash font-bold mb-6">Ready for a Better Dispatch Partner?</h2>
          <a href="/dispatch" className="inline-block px-8 py-3 bg-amber text-black font-bold rounded-lg hover:bg-amber-light transition">
            Get Dispatched Today
          </a>
        </motion.div>
      </section>
    </main>
  )
}
