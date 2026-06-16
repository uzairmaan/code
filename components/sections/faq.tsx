import React from 'react'
import { FAQAccordion } from '@/components/faq-accordion'
import { ScrollReveal } from '@/components/scroll-reveal'
import { trustFaqs } from '@/lib/site'

export function FaqSection() {
  const items = trustFaqs.map((f) => ({ question: f.q, answer: f.a }))
  return (
    <section id="faq" className="border-y border-gray-200 bg-white px-4 py-28 lg:px-8">
      <div className="container mx-auto max-w-3xl">
        <ScrollReveal className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">Straight answers</p>
          <h2 className="mt-3 font-clash text-4xl font-bold md:text-5xl">The questions every owner-operator asks.</h2>
        </ScrollReveal>
        <FAQAccordion items={items} accent="#FF8A00" />
      </div>
    </section>
  )
}
