'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    name: 'Marcus Johnson',
    company: 'Johnson Semi-Trucking',
    service: 'Semi-Trucks',
    quote: 'Finally found a dispatcher who actually answers the phone and knows the lanes. No more hunting, just professional freight.',
    benefit: 'Professional partnership',
    rating: 5,
  },
  {
    name: 'Sarah Chen',
    company: 'Chen & Partners Logistics',
    service: 'Box Trucks',
    quote: 'I can focus on driving. The dispatcher handles all the broker calls and paperwork. That alone is worth it.',
    benefit: 'Peace of mind',
    rating: 5,
  },
  {
    name: 'James Rodriguez',
    company: 'Rodriguez Hotshot Services',
    service: 'Hotshots',
    quote: "Been doing this 15 years and I've never had more reliable support. When I call, someone answers. Every time.",
    benefit: 'Real support',
    rating: 5,
  },
]

export function TestimonialsCarousel() {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-clash font-bold mb-4">Carriers Are Doing Better</h2>
          <p className="text-lg text-gray-600">Real feedback from real owner-operators</p>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="glass rounded-xl p-8 md:p-12 border border-amber/30 min-h-80"
          >
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(testimonials[activeIdx].rating)].map((_, i) => (
                <span key={i} className="text-amber text-lg">
                  ★
                </span>
              ))}
            </div>

            {/* Quote */}
            <p className="text-2xl font-clash font-semibold mb-8 text-gray-900">
              "{testimonials[activeIdx].quote}"
            </p>

            {/* Author */}
            <div className="space-y-2 mb-6 pb-6 border-b border-gray-200">
              <p className="font-bold text-lg">{testimonials[activeIdx].name}</p>
              <p className="text-sm text-gray-600">{testimonials[activeIdx].company}</p>
            </div>

            {/* Benefit */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{testimonials[activeIdx].service}</span>
              <span className="text-amber font-bold">→ {testimonials[activeIdx].benefit}</span>
            </div>
          </motion.div>
          </AnimatePresence>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className="h-2 rounded-full transition-all"
                animate={{
                  width: activeIdx === idx ? 24 : 8,
                  backgroundColor: activeIdx === idx ? '#FF8A00' : 'rgba(0,0,0,0.15)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
