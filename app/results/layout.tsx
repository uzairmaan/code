import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Carrier Spotlights — Real Owner-Operators',
  description:
    'Real owner-operators dispatched by FreightFlow — what they run and what changed when a real dispatcher had their back. No leaderboards, no hype. Just honest partnerships across semis, box trucks, and hotshots.',
  alternates: { canonical: '/results' },
  openGraph: {
    title: 'Carrier Spotlights — Real Owner-Operators | FreightFlow',
    description: 'The drivers behind the trucks, and what changed when a real dispatcher had their back.',
    url: '/results',
    images: ['/services/semis.jpg'],
  },
}

export default function ResultsLayout({ children }: { children: React.ReactNode }) {
  return children
}
