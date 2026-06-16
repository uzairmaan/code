import React from 'react'

const partners = ['DAT One', 'Truckstop', 'Amazon Relay', 'C.H. Robinson', 'TQL', 'J.B. Hunt 360', 'Coyote', 'Uber Freight']

export function LogoMarquee() {
  return (
    <section className="border-y border-gray-200 bg-gray-50 px-4 py-14 lg:px-8">
      <div className="container mx-auto">
        <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.3em] text-gray-500">
          Brokers and boards we work with daily
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {partners.map((name) => (
            <span key={name} className="whitespace-nowrap font-clash text-lg font-semibold text-gray-400 md:text-xl">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
