export type PropertyId = 'nicoya' | 'manitoulin'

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
      'The flagship blueprint. The rest of the WASLOST network builds on the WLSN model and framework.',
    description:
      'Off-grid glass sanctuary set on the Rainforest / Pacific Coast. A token launch funds the seed capital and finances the off-grid sanctuary build. Token holders receive dividends from the sanctuary. WLSN: Nicoya is the flagship blueprint—the rest of the WASLOST network builds on the WLSN model and framework.',
    image: '/images/wlsn-nicoya.webp',
    imageAlt:
      'Rainforest meeting the Pacific Coast from a coastal bluff at WLSN: Nicoya, Costa Rica',
    imageWidth: 1920,
    imageHeight: 1080,
    metrics: [
      { label: 'Role', value: 'Flagship Sanctuary' },
      { label: 'Setting', value: 'Rainforest / Pacific Coast' },
      { label: 'Funding', value: 'Token Launch → Seed & Build' },
      { label: 'Returns', value: 'Holder Dividends', accent: true },
      { label: 'Framework', value: 'WLSN Model' },
    ],
  },
  manitoulin: {
    id: 'manitoulin',
    name: 'Manitoulin Eco Park',
    location: 'Tehkummah, Ontario, Canada',
    badge: 'Network Sample — Onboarding Pipeline',
    summary:
      'A verified network sample from the onboarding pipeline, scaling on the WLSN model and framework.',
    description:
      '268 deeded acres in Tehkummah, Ontario, Canada. Canada’s first commercial RASC Dark Sky Preserve, operating since 2021 with two campgrounds, cabins, bunkies, tipis, and astronomy programming.',
    image: '/images/manitoulin-eco-park.webp',
    imageAlt:
      'Star-filled night sky over a northern forest campground, representing a dark-sky eco-park',
    imageWidth: 1800,
    imageHeight: 1440,
    href: 'https://www.manitoulinecopark.com/',
    hrefLabel: 'manitoulinecopark.com',
    metrics: [
      { label: 'Land', value: '268 deeded acres' },
      { label: 'Designation', value: 'RASC Dark Sky Preserve' },
      { label: 'Operating', value: 'Since 2021' },
      { label: 'Program', value: 'Campgrounds, cabins, astronomy' },
    ],
  },
}

export const propertyList = [properties.nicoya, properties.manitoulin]

export const wlsnLifecycle = [
  {
    step: '01',
    title: 'Token Launch & Seed',
    body: 'A token launch funds the seed capital for WLSN: Nicoya, the flagship sanctuary.',
  },
  {
    step: '02',
    title: 'Sanctuary Build',
    body: 'Seed capital finances the off-grid glass sanctuary on the Rainforest / Pacific Coast.',
  },
  {
    step: '03',
    title: 'Holder Dividends',
    body: 'Token holders receive dividends from the sanctuary.',
  },
  {
    step: '04',
    title: 'Network Framework',
    body: 'The rest of the WASLOST network builds on the WLSN model across 300+ onboarding sites.',
  },
] as const

export const howItWorks = [
  {
    title: 'Token launch',
    body: 'A token launch funds the seed capital for WLSN: Nicoya and finances the off-grid sanctuary build.',
  },
  {
    title: 'Sanctuary build',
    body: 'WLSN: Nicoya rises as an off-grid glass sanctuary on the Rainforest / Pacific Coast—the flagship blueprint.',
  },
  {
    title: 'Holder dividends',
    body: 'Token holders receive dividends from the sanctuary.',
  },
  {
    title: 'Network onboarding',
    body: '300+ off-grid sites onboard to the WASLOST network, scaling on the WLSN model and framework.',
  },
] as const

export const whitePaper = {
  title: 'The destination layer for real\u2011world assets',
  problem:
    'Sanctuaries and off-grid retreats that restore people are too expensive to own and too fragmented to find. Hundreds sit half-built, dreaming of capital and skills.',
  bridge:
    'WLSN: Nicoya is the flagship blueprint. A token launch funds the seed capital and finances the off-grid sanctuary build. Token holders receive dividends from the sanctuary. The rest of the WASLOST network builds on the WLSN model and framework.',
  economics: [
    { label: 'Flagship', value: 'WLSN: Nicoya, Costa Rica' },
    { label: 'Setting', value: 'Rainforest / Pacific Coast' },
    { label: 'Funding', value: 'Token Launch → Seed & Build' },
    { label: 'Returns', value: 'Holder Dividends' },
    { label: 'Network', value: '300+ sites onboarding' },
  ],
  framework: [
    'WLSN: Nicoya is the flagship sanctuary and the blueprint for the network.',
    'A token launch funds seed capital and finances the off-grid sanctuary build.',
    'Token holders receive dividends from the sanctuary.',
    '300+ off-grid sites are onboarding to the WASLOST network on the WLSN model and framework.',
  ],
} as const

export const ownerCategories = [
  'Off-Grid Cabin',
  'Glass Sanctuary',
  'Dark Sky / Eco Park',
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
