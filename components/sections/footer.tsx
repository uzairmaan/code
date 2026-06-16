import React from 'react'
import Link from 'next/link'

const columns = [
  {
    title: 'Services',
    links: [
      { href: '/services/semis', label: 'Semi-Truck Dispatch' },
      { href: '/services/box-trucks', label: '26-ft Box Trucks' },
      { href: '/services/hotshots', label: 'Hotshot Dispatch' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/results', label: 'Carrier Spotlights' },
      { href: '/contact', label: 'Contact' },
      { href: '/dispatch', label: 'Talk to a Dispatcher' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="container mx-auto px-4 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Link href="/" className="font-clash text-2xl font-bold tracking-tight">
              Freight<span className="text-amber">Flow</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600">
              Honest dispatch for owner-operators and small fleets since 2016. We work the brokers, build the lanes, and handle the
              paperwork — you drive, and a real person has your back.
            </p>
            <div className="mt-6 flex items-center gap-3 font-mono text-xs text-gray-500">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
              Dispatchers online 24/7
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500">{col.title}</h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-gray-600 transition-colors hover:text-amber">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 mb-8 h-px w-full bg-gray-200" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-gray-500 md:flex-row">
          <p>© {new Date().getFullYear()} FreightFlow LLC. All rights reserved.</p>
          <p className="font-mono">MC-compliant · No forced dispatch · Cancel anytime</p>
        </div>
      </div>
    </footer>
  )
}
