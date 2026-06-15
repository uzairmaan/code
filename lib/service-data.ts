export interface ServiceData {
  id: 'semis' | 'box-trucks' | 'hotshots'
  name: string
  subtitle: string
  accent: string
  icon: string
  description: string
  keyBenefit: string
  specs: { capacity: string; lanes: string; typical: string; turnAround: string }
  equipmentTypes?: string[]
  hotspots: Array<{ label: string; x: number; y: number; description: string }>
  freightTypes: string[]
  comparisonPoints: Array<{ feature: string; withFreightFlow: string; without: string }>
  faqs: Array<{ question: string; answer: string }>
  story: { heading: string; paragraphs: string[] }
}

export const servicesData: Record<string, ServiceData> = {
  semis: {
    id: 'semis',
    name: 'Semi-Trucks',
    subtitle: 'Long-Haul OTR',
    accent: '#FF8A00',
    icon: '🚛',
    description: 'Your dispatcher knows every inch of the major lanes and which brokers actually pay fair. We hunt the good stuff—loads that pencil out without cutting corners.',
    keyBenefit: 'Dispatchers who know the road',
    specs: { capacity: '45,000 – 48,000 lbs', lanes: 'All 48 states + Canada', typical: 'Full-truckload (FTL)', turnAround: '3–5 days avg' },
    equipmentTypes: ['Dry Van', 'Reefer', 'Flatbed', 'Stepdeck', 'Power Unit'],
    hotspots: [{ label: 'Cab', x: 18, y: 30, description: 'Climate-controlled sleeper cab' }],
    freightTypes: ['General freight', 'Produce', 'Electronics', 'Machinery', 'Consumer goods', 'Building materials'],
    comparisonPoints: [
      { feature: 'Dispatcher Quality', withFreightFlow: 'Someone who answers your call, knows detention reality', without: 'Load board hunt on your own time' },
      { feature: 'Load Vetting', withFreightFlow: 'Pre-screened for broker reliability and fair rates', without: 'Every broker on the board is a gamble' },
      { feature: 'Support', withFreightFlow: '24/7 dispatch for pickups, delays, lumper issues', without: 'You handle every problem yourself' },
    ],
    faqs: [
      { question: 'Do I need my own MC/DOT?', answer: 'Yes, we work with established carriers and owner-operators.' },
      { question: 'How does dispatch work?', answer: 'Your dispatcher sends you pre-vetted loads with real details. You accept or pass. No forced freight.' },
      { question: 'What if I have a problem on the road?', answer: 'Call dispatch 24/7. We handle broker communication, detention claims, lumper coordination—everything.' },
    ],
    story: {
      heading: 'Why this works',
      paragraphs: [
        "The load board is not your friend. It is crowded, the best freight is gone before you finish dialing, and half the brokers never pick up. Hunting loads yourself burns the hours you should spend driving — or resting.",
        "We have spent the last ten years building dispatch the right way: real broker relationships, honest lane knowledge, and a dispatcher who actually answers the phone. We know which brokers honor a rate confirmation and which ones suddenly 'forget' the detention they promised.",
        "So when we bring you a flatbed run or a reefer load, it is already vetted. The broker is one we have worked with. The lane sets you up to reload instead of stranding you. You stay moving and spend your energy on the road, not on the phone.",
      ],
    },
  },
  'box-trucks': {
    id: 'box-trucks',
    name: '26-ft Box Trucks',
    subtitle: 'Regional & Local',
    accent: '#22D3EE',
    icon: '📦',
    description: 'More consistent regional work. Your dispatcher hunts the reliable lanes—LTL, partial loads, and quick turns that keep your truck moving and your logbook manageable.',
    keyBenefit: 'Steady regional work',
    specs: { capacity: '12,000 – 15,000 lbs', lanes: 'Regional hubs and metro areas', typical: 'LTL + partial loads', turnAround: '1–2 days avg' },
    hotspots: [{ label: 'Cargo area', x: 16, y: 35, description: 'Efficient cargo space' }],
    freightTypes: ['Packaged goods', 'Retail merchandise', 'Food & beverage', 'Office equipment', 'Return freight'],
    comparisonPoints: [
      { feature: 'Load Frequency', withFreightFlow: 'Consistent regional runs, shorter cycles', without: 'Spot-market hunting, empty miles' },
      { feature: 'Driver Preference', withFreightFlow: 'Loads match your home time and territory', without: 'One-off loads wherever the market is' },
      { feature: 'Consistency', withFreightFlow: 'Built relationships with regional shippers', without: 'Dependent on spot rates' },
    ],
    faqs: [
      { question: 'Do I need a CDL?', answer: 'No CDL required for vehicles under 26,001 GVWR. But check your state—rules vary.' },
      { question: 'What kind of loads?', answer: 'Retail freight, LTL, perishables, office equipment. Mix of quick turns and regional hauls.' },
      { question: 'How often do I load/unload?', answer: 'Varies by load. We target mixed carrier/shipper freight so you are not loading every run.' },
    ],
    story: {
      heading: 'Why this works',
      paragraphs: [
        "Box truck work looks like the easy way in — no CDL, lower overhead, runs close to home. Then reality hits: the freight is feast or famine, LTL brokers nickel-and-dime every stop, and empty miles between gigs eat your margin.",
        "In ten years of dispatching, we have learned the operators who win do not chase one-off loads. They run a route — same region, same handful of shippers, freight that repeats. That comes from a dispatcher working the phones and building real relationships with regional distributors.",
        "That is the part we handle. We are not sending you across three states for a load that barely beats your fuel. We work the regional shippers who need someone reliable, so your week looks like a schedule instead of a scramble.",
      ],
    },
  },
  hotshots: {
    id: 'hotshots',
    name: 'Hotshots',
    subtitle: 'Expedited & Specialized',
    accent: '#EF4444',
    icon: '⚡',
    description: 'Time-sensitive moves pay better, but brokers are picky about who they trust. Your dispatcher has the relationships to line up the premium stuff.',
    keyBenefit: 'Higher-value urgent freight',
    specs: { capacity: '20,000 – 45,000 lbs', lanes: 'Interstate + remote specialty routes', typical: 'Urgent loads 12–36 hrs', turnAround: '12–36 hrs avg' },
    hotspots: [{ label: 'Hitch system', x: 18, y: 32, description: 'Heavy-duty gooseneck' }],
    freightTypes: ['Emergency machinery', 'Oil & gas equipment', 'Construction equipment', 'Time-critical parts', 'Specialty loads'],
    comparisonPoints: [
      { feature: 'Broker Access', withFreightFlow: 'Direct relationships with expedited brokers', without: 'Load boards list rejected loads' },
      { feature: 'Rate Reality', withFreightFlow: 'Rates match the urgency and distance', without: 'Haggling every move' },
      { feature: 'Dispatch Speed', withFreightFlow: 'Same-day or next-move notification', without: 'You monitor boards 24/7' },
    ],
    faqs: [
      { question: 'What qualifications do I need?', answer: 'Depends on cargo. Standard: clean record, 5+ years experience. Hazmat requires endorsement and certifications.' },
      { question: 'How fast do you find loads?', answer: 'Dispatcher monitors urgent freight all day. Typical notification within hours of availability.' },
      { question: 'Is hotshot work reliable?', answer: 'It is peaks and valleys. We smooth it out with a mix of expedited and regular lane freight.' },
    ],
    story: {
      heading: 'Why this works',
      paragraphs: [
        "Hotshot looks good on paper until you understand the game. The urgent moves pay, but the brokers handing out that freight do not give it to a name they have never heard of. They call the carriers they trust. If you are not on that list, you get the leftovers — loads three other trucks already turned down.",
        "Earning a spot on that list takes years of hitting every window and never burning a broker. Over the last ten years we have built exactly those relationships, so when an expedited load drops, our phone rings before it ever reaches a board.",
        "We are also straight with you about the rhythm. Hotshot has dead weeks, and anyone promising steady premium freight every single day is selling something. We balance the urgent work with steady lane freight, so a slow stretch does not turn into a missed truck payment.",
      ],
    },
  },
}
