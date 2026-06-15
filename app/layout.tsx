import type { Metadata } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import { Providers } from '@/components/providers'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/sections/footer'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
const grotesk = Space_Grotesk({ variable: '--font-clash', subsets: ['latin'], weight: ['400', '500', '600', '700'] })
const mono = JetBrains_Mono({ variable: '--font-jetbrains', subsets: ['latin'], weight: ['400', '600', '700'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://freightflow.com'),
  title: {
    default: 'FreightFlow | Truck Dispatch Service for Owner-Operators',
    template: '%s | FreightFlow Dispatch',
  },
  description:
    'A truck dispatch service run by people who know the road. Dedicated dispatchers for semi-trucks, box trucks, and hotshots — van, reefer, flatbed, stepdeck, and power-only. No forced loads, no runaround, just honest freight and dispatchers who answer the phone.',
  keywords: [
    'truck dispatch service',
    'truck dispatcher for owner operators',
    'semi truck dispatch',
    'box truck dispatch',
    'hotshot dispatch',
    'reefer dispatch',
    'flatbed dispatch',
    'stepdeck dispatch',
    'power only dispatch',
    'dedicated lanes dispatch',
    'owner operator dispatch',
    'freight dispatching company',
  ],
  authors: [{ name: 'FreightFlow' }],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'FreightFlow | Truck Dispatch Service for Owner-Operators',
    description:
      'Dedicated dispatchers who know the road. Semi-trucks, box trucks, and hotshots — van, reefer, flatbed, stepdeck, and power-only. No forced loads, just honest freight.',
    url: 'https://freightflow.com',
    siteName: 'FreightFlow',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FreightFlow | Truck Dispatch Service for Owner-Operators',
    description:
      'Dedicated dispatchers who know the road. No forced loads, just honest freight and people who answer the phone.',
  },
  robots: { index: true, follow: true },
}

// Structured data for SEO + Generative Engine Optimization (GEO).
// Helps search engines and AI answer engines understand and cite the business.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': 'https://freightflow.com/#organization',
      name: 'FreightFlow',
      description:
        'Truck dispatch service for owner-operators and small fleets, backed by over ten years of transportation experience. Dispatching semi-trucks, box trucks, and hotshots across van, reefer, flatbed, stepdeck, and power-only equipment.',
      foundingDate: '2016',
      url: 'https://freightflow.com',
      telephone: '+1-800-555-1234',
      email: 'dispatch@freightflow.com',
      areaServed: { '@type': 'Country', name: 'United States' },
      knowsAbout: [
        'Truck dispatching',
        'Owner-operator dispatch',
        'Dedicated freight lanes',
        'Broker negotiation',
        'Detention and lumper coordination',
        'MC/DOT authority',
      ],
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
    },
    {
      '@type': 'Service',
      name: 'Truck Dispatch Service',
      serviceType: 'Freight dispatching for owner-operators and small fleets',
      provider: { '@id': 'https://freightflow.com/#organization' },
      areaServed: { '@type': 'Country', name: 'United States' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Dispatch Services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Semi-Truck Dispatch (Van, Reefer, Flatbed, Stepdeck, Power-Only)' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '26-ft Box Truck Dispatch' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Hotshot & Expedited Dispatch' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Dedicated Lane Sourcing' } },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What does a truck dispatch service do?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A dispatch service finds and books freight for owner-operators and carriers, negotiates with brokers, handles rate confirmations and paperwork, and supports the driver through pickups, detention, and lumper issues. FreightFlow assigns a dedicated dispatcher who knows your equipment and lanes.',
          },
        },
        {
          '@type': 'Question',
          name: 'What equipment does FreightFlow dispatch?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'For semi-trucks we dispatch dry van, reefer, flatbed, stepdeck, and power-only. We also dispatch 26-ft box trucks for regional work and hotshots for expedited and specialty freight.',
          },
        },
        {
          '@type': 'Question',
          name: 'Will I be forced to take loads?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. You see the load details before you commit and decide whether to accept or pass. FreightFlow does not force freight on its carriers.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are dedicated lanes?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Dedicated lanes are consistent, repeating freight routes between the same shippers. Instead of hunting new loads every day, you run established routes with predictable schedules. FreightFlow sources these lanes by building direct relationships with shippers and brokers.',
          },
        },
      ],
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.variable} ${grotesk.variable} ${mono.variable} bg-gray-50 text-gray-900 antialiased`}>
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
