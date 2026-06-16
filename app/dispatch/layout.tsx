import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Talk to a Dispatcher',
  description:
    'Tell us how you run — your truck, your lanes, your home time. A real dispatcher takes it from there. No forced loads, no contracts, no fairy-tale numbers. 24/7 support since 2016.',
  alternates: { canonical: '/dispatch' },
  openGraph: {
    title: 'Talk to a Dispatcher | FreightFlow',
    description: 'Tell us how you run. A real person takes it from there — no forced loads, no contracts.',
    url: '/dispatch',
    images: ['/services/hotshots.jpg'],
  },
}

export default function DispatchLayout({ children }: { children: React.ReactNode }) {
  return children
}
