'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ServiceData } from '@/lib/service-data'
import { TruckSpecDiagram } from '@/components/truck-spec-diagram'
import { FAQAccordion } from '@/components/faq-accordion'
import { ComparisonReveal } from '@/components/comparison-reveal'
import { MagneticButton } from '@/components/ui/magnetic-button'

interface ServicePageProps {
  service: ServiceData
}

export function ServicePage({ service }: ServicePageProps) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <section className="pt-36 pb-20 px-4 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10"
            style={{ backgroundColor: service.accent }}
          />
        </div>

        <motion.div
          className="container mx-auto relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="max-w-3xl">
            <p
              className="mb-4 inline-block rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em]"
              style={{ color: service.accent, borderColor: `${service.accent}55`, backgroundColor: `${service.accent}11` }}
            >
              {service.subtitle}
            </p>
            <h1 className="text-5xl md:text-6xl font-clash font-bold tracking-tight">
              {service.name}
            </h1>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 max-w-2xl mt-8 leading-relaxed"
          >
            {service.description}
          </motion.p>

          {/* Key Benefits */}
          <motion.div variants={itemVariants} className="grid sm:grid-cols-3 gap-6 mt-12">
            {[
              { label: 'Capacity', value: service.specs.capacity },
              { label: 'Service Area', value: service.specs.lanes },
              { label: 'Turnaround', value: service.specs.turnAround },
            ].map((stat, idx) => (
              <div key={idx} className="glass rounded-lg p-4 border" style={{ borderColor: `${service.accent}33` }}>
                <p className="text-xs uppercase tracking-widest text-gray-600 mb-2">{stat.label}</p>
                <p className="font-bold" style={{ color: service.accent }}>
                  {stat.value}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Specs Section */}
      <section className="py-24 px-4 border-y border-gray-200">
        <motion.div
          className="container mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-clash font-bold mb-12">
            The Rig
          </motion.h2>

          <TruckSpecDiagram
            hotspots={service.hotspots}
            accent={service.accent}
            truckType={service.id === 'semis' ? 'semi' : service.id === 'box-trucks' ? 'box' : 'hotshot'}
          />

          {/* Equipment Types for Semis */}
          {service.id === 'semis' && service.equipmentTypes && (
            <motion.div variants={itemVariants} className="mt-16">
              <h3 className="text-2xl font-clash font-bold mb-6">Equipment We Dispatch</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {service.equipmentTypes.map((equipment, idx) => (
                  <div
                    key={idx}
                    className="glass rounded-lg p-4 text-center border transition-all"
                    style={{ borderColor: `${service.accent}33` }}
                  >
                    <p className="font-semibold text-gray-800">{equipment}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* From the Road — narrative story */}
      <section className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white">
        <motion.div
          className="container mx-auto max-w-3xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p
            variants={itemVariants}
            className="font-mono text-xs uppercase tracking-[0.3em] mb-3"
            style={{ color: service.accent }}
          >
            {service.story.heading}
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="w-12 h-1 rounded-full mb-10"
            style={{ backgroundColor: service.accent }}
          />
          <div className="space-y-6">
            {service.story.paragraphs.map((paragraph, idx) => (
              <motion.p
                key={idx}
                variants={itemVariants}
                className={`leading-relaxed text-gray-700 ${idx === 0 ? 'text-xl md:text-2xl font-clash font-medium text-gray-900' : 'text-lg'}`}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </section>

      {/* What We Handle Section */}
      <section className="py-24 px-4 border-y border-gray-200">
        <motion.div
          className="container mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-clash font-bold mb-12">
            What We Handle
          </motion.h2>

          <motion.div variants={itemVariants} className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {service.freightTypes.map((type, idx) => (
              <motion.div
                key={idx}
                className="glass rounded-lg p-4 text-center border transition-all hover:border-gray-300"
                style={{ borderColor: `${service.accent}33` }}
                whileHover={{ scale: 1.05, borderColor: service.accent }}
              >
                <p className="text-sm font-semibold text-gray-700">{type}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white">
        <motion.div
          className="container mx-auto max-w-5xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-clash font-bold mb-4">
            With vs. Without
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-gray-600 mb-12">
            Why carriers choose FreightFlow over traditional load boards
          </motion.p>

          <ComparisonReveal points={service.comparisonPoints} accent={service.accent} />
        </motion.div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 border-y border-gray-200">
        <motion.div
          className="container mx-auto max-w-3xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-clash font-bold mb-12">
            Frequently Asked
          </motion.h2>

          <FAQAccordion items={service.faqs} accent={service.accent} />
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl opacity-10"
            style={{ backgroundColor: service.accent }}
          />
        </div>

        <motion.div
          className="container mx-auto text-center relative z-10 max-w-2xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-clash font-bold mb-6">
            Ready to Stop Hunting Loads?
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-gray-600 mb-10">
            Professional dispatchers, honest brokers, and freight that pencils out. Let's get you working.
          </motion.p>

          <motion.div variants={itemVariants}>
            <MagneticButton variant="primary">Get Dispatched Now →</MagneticButton>
          </motion.div>
        </motion.div>
      </section>

      {/* Mobile Sticky Dock */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 md:hidden bg-gradient-to-t from-gray-50 via-gray-50 to-transparent p-4 border-t border-gray-200 z-40"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1, type: 'spring', stiffness: 100, damping: 20 }}
      >
        <MagneticButton variant="primary" className="w-full">
          Get Dispatched →
        </MagneticButton>
      </motion.div>

      {/* Mobile padding */}
      <div className="h-20 md:hidden" />
    </main>
  )
}
