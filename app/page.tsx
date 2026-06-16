import React from 'react'
import { HeroCinematic } from '@/components/sections/hero-cinematic'
import { InteractiveServices } from '@/components/sections/interactive-services'
import { TrustPillars } from '@/components/sections/trust-pillars'
import { HowDispatchWorks } from '@/components/sections/how-dispatch-works'
import { DedicatedLanes } from '@/components/sections/dedicated-lanes'
import { LogoMarquee } from '@/components/sections/logo-marquee'
import { TestimonialsCarousel } from '@/components/sections/testimonials-carousel'
import { FaqSection } from '@/components/sections/faq'
import { ContactSection } from '@/components/sections/contact-section'
import { ClosingCTA } from '@/components/sections/closing-cta'
import { JsonLd } from '@/components/json-ld'
import { faqLd } from '@/lib/site'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <JsonLd data={faqLd} />
      <HeroCinematic />
      <InteractiveServices />
      <TrustPillars />
      <HowDispatchWorks />
      <DedicatedLanes />
      <LogoMarquee />
      <TestimonialsCarousel />
      <FaqSection />
      <ContactSection />
      <ClosingCTA />
    </main>
  )
}
