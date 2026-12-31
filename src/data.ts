export type PropertyId = 'nicoya'

export type PropertyMetric = {
  label: string
  value: string
  accent?: boolean
}

export type Property = {
  id: PropertyId
  name: string
  location: string
  badge: string
  summary: string
  description: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  href?: string
  hrefLabel?: string
  metrics: PropertyMetric[]
}

export const properties: Record<PropertyId, Property> = {
  nicoya: {
    id: 'nicoya',
    name: 'WLSN: Nicoya, Costa Rica',
    location: 'Nicoya, Costa Rica',
    badge: 'Flagship Sanctuary',
    summary:
      'The first Sanctuary on the curated destination marketplace. The 90-day plan exists to record this class of deed.',
    description:
      'Off-grid glass sanctuary set on the Rainforest / Pacific Coast. WLSN: Nicoya is the flagship Sanctuary WasLost is built to discover, book, and hold: a dedicated SPV, a recorded deed, and a live marketplace around one extraordinary place.',
    image: '/images/wlsn-nicoya.webp',
    imageAlt:
      'Rainforest meeting the Pacific Coast from a coastal bluff at WLSN: Nicoya, Costa Rica',
    imageWidth: 1920,
    imageHeight: 1080,
    metrics: [
      { label: 'Role', value: 'Flagship Sanctuary' },
      { label: 'Setting', value: 'Rainforest / Pacific Coast' },
      { label: 'Hold', value: 'SPV per Sanctuary' },
      { label: 'Path', value: 'Discover · Book · Own', accent: true },
    ],
  },
}

export const propertyList = [properties.nicoya]

export const databaseStats = [
  { value: '1,000', label: 'off-grid projects catalogued' },
  { value: '500', label: 'active properties' },
  { value: '300', label: 'founders ready to raise' },
  { value: '1', label: 'flagship deed first' },
] as const

export const flywheel = [
  {
    step: '01',
    title: 'Spend time',
    body: 'Come to a node as a guest. Each place keeps its own stays, programmes, and welcome. Time on site is the simplest way into the network.',
  },
  {
    step: '02',
    title: 'Take part',
    body: 'Promote or clip a place, or use shared physical and digital resources. Investing is a path once it is legally available. Each node decides what holders receive there.',
  },
  {
    step: '03',
    title: 'Belong',
    body: 'Ownership means belonging, contribution, and a stake in a better way of living. One network token is meant to open access across nodes. The legal structure is being designed with counsel.',
  },
] as const

export const tokenSupply = {
  total: '1,000,000,000 $LOST',
  seedShare: '10%',
  seedTokens: '100,000,000 $LOST',
  seedPrice: '$0.001',
  seedRaise: '$100,000',
  fdv: '$1,000,000',
} as const

export const incomeSplit = [
  {
    share: '40%',
    title: 'Holder Dividends',
    body: 'Paid pro rata to staked $LOST, with higher weight for longer lock.',
  },
  {
    share: '30%',
    title: 'Property & Treasury Fund',
    body: 'Acquires and improves the next Sanctuaries.',
  },
  {
    share: '20%',
    title: 'Buyback & Recycle',
    body: 'Open-market buybacks routed to the Ecosystem Pool.',
  },
  {
    share: '10%',
    title: 'Platform Operations',
    body: 'Product, team, and infrastructure.',
  },
] as const

export const stakeTiers = [
  {
    name: 'Wanderer',
    stake: 'Entry',
    benefits: 'Dividend share, booking discount',
  },
  {
    name: 'Resident',
    stake: 'Mid',
    benefits: 'Dividend share, annual Stay Credits, priority booking',
  },
  {
    name: 'Owner',
    stake: 'Top',
    benefits:
      'Boosted dividend weight, expanded Stay Credits, first access to new Sanctuaries, governance voice',
  },
] as const

export const supplyAllocation = [
  {
    allocation: 'Seed Token Launch',
    share: '10%',
    tokens: '100,000,000',
    terms: 'Sold at $0.001 to raise $100,000',
  },
  {
    allocation: 'Liquidity & Public Launch',
    share: '10%',
    tokens: '100,000,000',
    terms: 'Paired liquidity and public distribution',
  },
  {
    allocation: 'Property & Treasury Reserve',
    share: '25%',
    tokens: '250,000,000',
    terms: 'Funds property acquisition; released by milestone',
  },
  {
    allocation: 'Ecosystem & Community',
    share: '20%',
    tokens: '200,000,000',
    terms: 'Guest rewards, founder onboarding, grants, partnerships',
  },
  {
    allocation: 'Team',
    share: '20%',
    tokens: '200,000,000',
    terms: '4-year vesting, 12-month cliff',
  },
  {
    allocation: 'Advisors',
    share: '5%',
    tokens: '50,000,000',
    terms: '2-year vesting',
  },
  {
    allocation: 'Operating Reserve',
    share: '10%',
    tokens: '100,000,000',
    terms: 'Platform operations; locked 12 months',
  },
] as const

export const seedPlan = [
  {
    window: 'Days 1–30',
    title: 'Lock the Target',
    items: [
      'Score top 10–15 properties from the database against acquisition criteria',
      'Site visits and physical due diligence on top 3 candidates',
      'Execute LOI or purchase option with 60–90 day contingency window',
      'Begin SPV structuring in parallel',
    ],
    deliverable: 'Flagship property under contract, SPV in progress.',
  },
  {
    window: 'Days 31–60',
    title: 'Prove the Dirt',
    items: [
      'Full due diligence: title, survey, perc, zoning, access, back-tax check',
      'SPV formed; token economy and launch plan finalized',
      'Marketplace MVP live with first listings and user signups',
      'Banking and treasury accounts opened',
    ],
    deliverable: 'Diligence cleared, SPV formed, marketplace live.',
  },
  {
    window: 'Days 61–90',
    title: 'Close and Launch',
    items: [
      'Exercise option; close property into SPV; record deed',
      'Deploy $LOST token, staking, and dividend contracts; complete the seed token launch',
      'Open Stay Credits and holder tiers',
      'Build the holder base from marketplace signups and community channels',
    ],
    deliverable: 'Deed recorded in SPV, $LOST live, dividend and Stay Credit system running.',
  },
] as const

export const seedUseOfFunds = [
  { label: 'Entity & Closing', amount: '$35,000' },
  { label: 'Property Securing', amount: '$30,000' },
  { label: 'Marketplace MVP', amount: '$20,000' },
  { label: 'Token Infrastructure', amount: '$10,000' },
  { label: 'Community Growth', amount: '$5,000' },
] as const

export const ownerCategories = [
  'Geodesic Sanctuary',
  'Jungle Retreat',
  'Desert Compound',
  'Coastal Refuge',
  'Wellness Sanctuary',
] as const

export function formatUsd(value: number, digits = 0) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}
