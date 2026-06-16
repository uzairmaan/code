export interface ServiceData {
  id: 'semis' | 'box-trucks' | 'hotshots'
  name: string
  subtitle: string
  accent: string
  description: string
  keyBenefit: string
  specs: { capacity: string; lanes: string; typical: string; turnAround: string }
  equipmentTypes?: string[]
  freightTypes: string[]
  story: { heading: string; paragraphs: string[] }
  comparisonPoints: Array<{ feature: string; withFreightFlow: string; without: string }>
  faqs: Array<{ question: string; answer: string }>
}

export const servicesData: Record<string, ServiceData> = {
  semis: {
    id: 'semis',
    name: 'Semi-Trucks',
    subtitle: 'Long-Haul OTR',
    accent: '#FF8A00',
    description:
      "Cross-country freight from brokers who actually pick up. Ten years taught us which lanes run steady and which brokers waste your day — so you can stop refreshing the board and start rolling.",
    keyBenefit: 'Steady miles on lanes we already know',
    specs: { capacity: '45,000 – 48,000 lbs', lanes: 'All 48 states + Canada', typical: 'Full-truckload (FTL)', turnAround: '3–5 days avg' },
    equipmentTypes: ['Dry Van', 'Reefer', 'Flatbed', 'Stepdeck', 'Power-Only'],
    freightTypes: ['Dry goods', 'Produce', 'Electronics', 'Machinery', 'Consumer goods', 'Building materials'],
    story: {
      heading: 'Why this works',
      paragraphs: [
        "The load board was never your friend. It's crowded, the best freight is gone before you finish dialing, and half the brokers never pick up. That's not a you problem — that's the board.",
        "After ten years dispatching semis, we know where the good lanes actually live: in broker relationships you can't build from a refresh button. We built those one clean load at a time.",
        "Your job is the road. Ours is the phone. We line up freight that fits your truck and your lanes — you decide what to run, and nobody pushes you onto a load you don't want.",
      ],
    },
    comparisonPoints: [
      { feature: 'Finding freight', withFreightFlow: 'Broker relationships built over ten years', without: 'Refreshing the load board alone' },
      { feature: 'Forced loads', withFreightFlow: 'You see every load and decide', without: "Take what's left or sit empty" },
      { feature: 'When problems hit', withFreightFlow: 'A real dispatcher, day or night', without: 'On hold, on your own' },
      { feature: 'Paperwork', withFreightFlow: 'We handle rate cons, detention, follow-up', without: 'Chasing brokers for your money' },
    ],
    faqs: [
      { question: 'Will I be forced to take loads?', answer: 'No. You see the details of every load before you commit, and you decide. We respect your judgment — that is the entire point.' },
      { question: 'Do I need my own MC/DOT?', answer: 'Yes. We dispatch for established carriers who run under their own authority.' },
      { question: 'What equipment do you dispatch?', answer: 'Dry van, reefer, flatbed, stepdeck, and power-only. Tell us what you run and the lanes you prefer.' },
    ],
  },
  'box-trucks': {
    id: 'box-trucks',
    name: '26-ft Box Trucks',
    subtitle: 'Regional & Local',
    accent: '#22D3EE',
    description:
      "Box truck work looks like the easy way in — until the freight goes feast-or-famine and LTL brokers nickel-and-dime every stop. We help you trade one-off gigs for routes you can plan around.",
    keyBenefit: 'Consistent regional runs, fewer empty miles',
    specs: { capacity: '12,000 – 15,000 lbs', lanes: 'Regional hubs', typical: 'LTL + partial loads', turnAround: '1–2 days avg' },
    freightTypes: ['Packaged goods', 'Retail merchandise', 'Perishables', 'Appliances', 'Furniture', 'Last-mile pallets'],
    story: {
      heading: 'Why this works',
      paragraphs: [
        "Box truck work looks easy until reality hits: the freight is feast or famine, LTL brokers nickel-and-dime every stop, and the empty miles between gigs quietly eat your margin.",
        "In ten years of dispatching, we have watched the operators who win do the same thing — they stop chasing one-off loads, lock in regional routes, build shipper relationships, and let volume add up.",
        "That is the job we do for you: steady regional lanes, fewer dead miles, and a dispatcher who picks up when a stop goes sideways.",
      ],
    },
    comparisonPoints: [
      { feature: 'Work flow', withFreightFlow: 'Steady regional routes', without: 'Feast-or-famine one-offs' },
      { feature: 'Empty miles', withFreightFlow: 'Routes planned to keep you loaded', without: 'Dead-heading between gigs' },
      { feature: 'Forced loads', withFreightFlow: 'You approve every run', without: 'Take it or leave it' },
      { feature: 'Support', withFreightFlow: '24/7 dispatcher who knows your route', without: 'A call center that does not' },
    ],
    faqs: [
      { question: 'Do I need a CDL?', answer: 'No CDL is required for vehicles under 26,001 lbs GVWR. We will match freight to what you are licensed and equipped to run.' },
      { question: 'Will I be forced to take loads?', answer: 'No. You see every load first and decide. No forced dispatch, ever.' },
      { question: 'Can you keep me close to home?', answer: 'Tell us your home base and the regions you prefer — building routes around your home time is the whole idea.' },
    ],
  },
  hotshots: {
    id: 'hotshots',
    name: 'Hotshots',
    subtitle: 'Expedited & Specialized',
    accent: '#EF4444',
    description:
      "Hotshot pays — but the brokers handing out the urgent moves don't give them to a name they've never heard of. Ten years in, we have those phones. Your job is to execute clean.",
    keyBenefit: 'Access to brokers who don’t call strangers',
    specs: { capacity: '20,000 – 45,000 lbs', lanes: 'Interstate + remote', typical: 'Expedited / time-critical', turnAround: '12–36 hrs avg' },
    freightTypes: ['Construction materials', 'Oil & gas equipment', 'Machinery', 'Building supplies', 'Agricultural equipment', 'Steel & pipe'],
    story: {
      heading: 'Why this works',
      paragraphs: [
        "Hotshot looks good on paper until you understand the game. The urgent moves pay, but the brokers handing out that freight don't give it to a name they've never heard of.",
        "Getting on that list takes years of hitting every window and never burning a broker. We have those relationships, and we have the phones that ring at 2 AM with the moves that pay.",
        "Your job is to execute them cleanly. Ours is making sure the phone rings — and that you are never pressured into a run that does not fit.",
      ],
    },
    comparisonPoints: [
      { feature: 'Access to freight', withFreightFlow: 'Brokers who know our name', without: 'Cold-calling for scraps' },
      { feature: 'Urgent moves', withFreightFlow: 'After-hours phones that ring', without: 'Missing the loads that pay' },
      { feature: 'Forced loads', withFreightFlow: 'You decide what fits', without: 'Pressure to take any run' },
      { feature: 'Reliability', withFreightFlow: 'Ten years of clean broker history', without: 'Starting your reputation from zero' },
    ],
    faqs: [
      { question: 'What does it take to run hotshot well?', answer: 'A clean record, the right trailer and securement, and the discipline to hit every window. We will be straight with you about whether it fits your setup.' },
      { question: 'Will I be forced to take loads?', answer: 'No. Even on expedited freight, you see the run and decide. We never pressure you onto a load.' },
      { question: 'How do you get the good moves?', answer: 'Relationships, built over ten years of never burning a broker. That history is what gets you the call.' },
    ],
  },
}
