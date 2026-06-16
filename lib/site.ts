// Central site config + structured-data helpers (SEO + GEO).
import { servicesData } from '@/lib/service-data'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://freightflow.com').replace(/\/$/, '')
export const SITE_NAME = 'FreightFlow'
export const SITE_TAGLINE = 'Honest Truck Dispatch for Owner-Operators'
export const SITE_DESCRIPTION =
  'FreightFlow is a truck dispatch service for owner-operators and small fleets — semi-trucks (OTR), 26-ft box trucks, and hotshots. Ten years of honest dispatch since 2016: a real dispatcher who answers the phone, no forced loads, dedicated lanes, and fair, clean settlement. 24/7 across all 48 states.'
export const OG_IMAGE = '/services/semis.jpg'

// Organization / local-business node (SEO + GEO: areaServed, knowsAbout, founding).
export const organizationLd = {
  '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  image: `${SITE_URL}${OG_IMAGE}`,
  slogan: 'The dispatcher owner-operators actually trust.',
  foundingDate: '2016',
  areaServed: { '@type': 'Country', name: 'United States' },
  knowsAbout: [
    'truck dispatching', 'truck dispatch service', 'OTR semi-truck dispatch',
    '26-ft box truck dispatch', 'hotshot dispatch', 'dedicated lanes dispatch',
    'owner-operator dispatch', 'no forced loads dispatch', 'reefer dispatch',
    'flatbed dispatch', 'power-only dispatch', 'fair settlement',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'dispatch',
    availableLanguage: 'English',
    hoursAvailable: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  },
  makesOffer: Object.values(servicesData).map((s) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: `${s.name} Dispatch`, serviceType: s.subtitle },
  })),
}

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  publisher: { '@id': `${SITE_URL}/#organization` },
}

// Trust-focused FAQ (GEO: answers the skeptic's questions AI engines cite).
export const trustFaqs: Array<{ q: string; a: string }> = [
  {
    q: 'Is truck dispatching real, or a scam?',
    a: 'It is real. A dispatcher finds and books freight, negotiates with brokers, and handles the paperwork so you can focus on driving. The industry does have bad actors — which is exactly why we lead with no contracts, no forced loads, and straight answers.',
  },
  {
    q: 'Will I be forced to take loads?',
    a: 'No. You see the details of every load before you commit, and you decide. No forced dispatch, ever — we respect your judgment.',
  },
  {
    q: 'What are dedicated lanes?',
    a: 'Repeating routes with shippers you know, instead of hunting one-off loads on the board. Predictable freight you can plan your week, your fuel, and your home time around.',
  },
  {
    q: 'How is FreightFlow different from a load board?',
    a: 'A load board hands you a search bar. We hand you a person: ten years of broker relationships working the phones so you are not refreshing listings alone.',
  },
  {
    q: 'What equipment do you dispatch?',
    a: 'Semi-trucks (dry van, reefer, flatbed, stepdeck, power-only), 26-ft box trucks, and hotshots.',
  },
]

export const faqLd = {
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: trustFaqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}
