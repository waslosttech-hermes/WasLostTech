export type PropertyId = 'alpine' | 'cliff'

export type Property = {
  id: PropertyId
  name: string
  location: string
  coords: string
  summary: string
  description: string
  image: string
  imageAlt: string
  raise: string
  fundedLabel: string
  fundedValue: number
  yieldPct: number
  yieldLabel: string
  sharePriceLabel: string
  unitsLabel: string
  structureNote: string
}

export const UNIT_PRICE = 100
export const MIN_UNITS = 1
export const MAX_UNITS = 500
export const DEFAULT_UNITS = 25

export const properties: Record<PropertyId, Property> = {
  alpine: {
    id: 'alpine',
    name: 'Alpine Meadow Cluster',
    location: 'Valais, Switzerland',
    coords: '46.2044° N, 7.3601° E',
    summary:
      'Fractional ownership of 12 off-grid glass sanctuaries in the Swiss Alps. 12,000 units total with quarterly rental yields.',
    description:
      'Twelve off-grid glass sanctuaries set in the Swiss Alps. Each $100 share is a Class A unit in a property-level SPV, with quarterly rental distributions and priority owner booking rates.',
    image:
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=2400&q=85',
    imageAlt: 'Alpine meadow and mountain landscape at the Alpine Meadow Cluster',
    raise: '$1.2M',
    fundedLabel: '78%',
    fundedValue: 78,
    yieldPct: 8.4,
    yieldLabel: '8.4% est. net',
    sharePriceLabel: '$100 / share',
    unitsLabel: '12,000 units',
    structureNote: 'SPV per property',
  },
  cliff: {
    id: 'cliff',
    name: 'North Atlantic Ocean Cliff',
    location: 'Cornwall, UK',
    coords: '50.4155° N, 5.0737° W',
    summary:
      'Cantilevered glass retreat situated on rugged Atlantic cliffs. Powered by wave micro-turbines and solar storage.',
    description:
      'A cantilevered glass retreat on rugged Atlantic cliffs, powered by wave micro-turbines and solar storage. Shares are issued at $100 per unit against an $850K target raise.',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2400&q=85',
    imageAlt: 'Contemporary cliffside house overlooking the North Atlantic',
    raise: '$850K',
    fundedLabel: '42%',
    fundedValue: 42,
    yieldPct: 9.1,
    yieldLabel: '9.1% est. net',
    sharePriceLabel: '$100 / share',
    unitsLabel: '8,500 units',
    structureNote: 'USD-First Escrow',
  },
}

export const propertyList = [properties.alpine, properties.cliff]

export const howItWorks = [
  {
    title: 'Property onboarding',
    body: 'Off-grid retreats and land builds are papered into dedicated Special Purpose Vehicles (SPVs).',
  },
  {
    title: 'Fractional tokenization',
    body: 'Shares are issued at accessible unit pricing ($100/unit) for seekers and investors.',
  },
  {
    title: 'Dual returns',
    body: 'Owners earn quarterly rental distributions and priority discounted booking access for personal escapes.',
  },
] as const

export const whitePaper = {
  title: 'The destination layer for real\u2011world assets',
  problem:
    'Sanctuaries and off-grid retreats that restore people are too expensive to own and too fragmented to find. Hundreds sit half-built, dreaming of capital and skills.',
  bridge:
    'Fractional ownership of turnkey, secluded properties into Class A units. Access capital, skills, and community.',
  economics: [
    { label: 'Target raise', value: '$1.2M (12,000 units @ $100)' },
    { label: 'Operating receipts', value: '$240,000' },
    { label: 'Payout per unit', value: '$4.1667 / unit' },
  ],
  legal: [
    'SPV per property (no cross-property claims)',
    'One unit, one claim legal representation',
    'USD-first primary settlement via escrow',
  ],
  timeline: '$100K, 90 days, 3 artifacts',
} as const

export const ownerCategories = [
  'Off-Grid Cabin',
  'Coastal Cliffhouse',
  'Mountain Sanctuary',
  'Eco Village / Farm',
] as const

export function formatUsd(value: number, digits = 0) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}

export function estimatePayout(units: number, yieldPct: number) {
  const investment = units * UNIT_PRICE
  const annual = investment * (yieldPct / 100)
  const quarterly = annual / 4
  return { investment, annual, quarterly }
}
