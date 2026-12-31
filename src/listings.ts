import { tokenSupply } from './data'

export type PropertySlug = 'wlsn-nicoya' | 'manitoulin-eco-park'
export type DetailView = 'mission' | 'thesis' | 'community' | 'raise'

export const detailViews: DetailView[] = ['mission', 'thesis', 'community', 'raise']

export type FounderProfile = {
  name: string
  role: string
  handle: string
  initials: string
  verified: boolean
  portrait?: string
}

export type DetailMetric = {
  label: string
  value: string
}

export type DetailContent = {
  kicker: string
  title: string
  lead: string
  body: string[]
  bullets: string[]
  metrics: DetailMetric[]
}

export type Listing = {
  slug: PropertySlug
  listingName: string
  shortName: string
  location: string
  setting: string
  badge: string
  sample: boolean
  live: boolean
  unitId: number
  pipeline: number
  spvStatus: string
  unitCode: string
  labCode: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  href?: string
  hrefLabel?: string
  founder?: FounderProfile
  summary: string
  views: Record<DetailView, DetailContent>
}

const seedMetrics: DetailMetric[] = [
  { label: 'Seed Token Launch', value: `${tokenSupply.seedShare} · ${tokenSupply.seedTokens}` },
  { label: 'Launch price', value: tokenSupply.seedPrice },
  { label: 'Seed raise', value: tokenSupply.seedRaise },
  { label: 'Implied FDV', value: tokenSupply.fdv },
]

export const listings: Listing[] = [
  {
    slug: 'wlsn-nicoya',
    listingName: 'WLSN: NICOYA, CR',
    shortName: 'WLSN: Nicoya',
    location: 'Nicoya Peninsula, Costa Rica',
    setting: 'Rainforest / Pacific Coast',
    badge: 'Flagship Sanctuary',
    sample: false,
    live: true,
    unitId: 1,
    pipeline: 300,
    spvStatus: 'Pre-launch',
    unitCode: 'UNIT EXIT',
    labCode: 'SANCTUARY LAB 01',
    image: '/images/wlsn-nicoya.webp',
    imageAlt:
      'Rainforest meeting the Pacific Coast from a coastal bluff at WLSN: Nicoya, Costa Rica',
    imageWidth: 1920,
    imageHeight: 1080,
    founder: {
      name: 'M. Robinson',
      role: 'Founder • WLSN',
      handle: '@mrobinson_wlsn',
      initials: 'MR',
      verified: true,
      portrait: '/images/founders/m-robinson.jpg',
    },
    summary:
      'Off-grid glass sanctuary built to discover, book, and hold: a dedicated SPV, a recorded deed, and a live marketplace around one extraordinary place.',
    views: {
      mission: {
        kicker: 'Mission',
        title: 'Record the first Sanctuary',
        lead: 'WLSN: Nicoya is the flagship Sanctuary WasLost is built to discover, book, and hold.',
        body: [
          'Off-grid glass sanctuary set on the Rainforest / Pacific Coast. A dedicated SPV, a recorded deed, and a live marketplace around one extraordinary place.',
          'The 90-day plan exists to complete one full cycle of the flywheel: secure a property, launch the marketplace, and launch the token.',
        ],
        bullets: [
          'Discover the locale on the curated marketplace',
          'Book stays that produce operating income',
          'Hold the Sanctuary in a dedicated SPV',
        ],
        metrics: [
          { label: 'Role', value: 'Flagship Sanctuary' },
          { label: 'Setting', value: 'Rainforest / Pacific Coast' },
          { label: 'Hold', value: 'SPV per Sanctuary' },
          { label: 'Path', value: 'Discover · Book · Own' },
        ],
      },
      thesis: {
        kicker: 'Thesis',
        title: 'The destination layer',
        lead: 'Real estate is the largest asset class on earth, yet it represents under 2% of on-chain RWA value.',
        body: [
          'WasLost is the bridge between physical destination property and on-chain ownership. Discovery builds the audience. Booking produces income and demand data. Ownership converts guests into stakeholders.',
          'The first completed deal, a real property held in an SPV, is the reference implementation for the next Sanctuary.',
        ],
        bullets: [
          'Supply first: 1,000 off-grid projects catalogued',
          '500 active properties in the founder database',
          '300 founders ready to raise through the platform',
        ],
        metrics: [
          { label: 'Catalogue', value: '1,000 projects' },
          { label: 'Active', value: '500 properties' },
          { label: 'Pipeline', value: '300 founders' },
          { label: 'First deed', value: 'Flagship Sanctuary' },
        ],
      },
      community: {
        kicker: 'Community',
        title: 'Waitlist before launch',
        lead: 'WasLost is pre-launch. Community access starts with the waitlist, marketplace notes, and the first Sanctuary.',
        body: [
          'Guests, holders, and founders share one network. Staked $LOST holders accrue Stay Credits for nights at WasLost Sanctuaries once the token and Stay Credit system are live.',
          'This page does not publish member counts. Join the waitlist for launch notes.',
        ],
        bullets: [
          'Wanderer, Resident, and Owner holder tiers after launch',
          'Stay Credits redeemable for nights at Sanctuaries',
          'Founders list a space and join the onboarding class',
        ],
        metrics: [
          { label: 'Status', value: 'Pre-launch' },
          { label: 'Access', value: 'Waitlist' },
          { label: 'Tiers', value: 'Wanderer · Resident · Owner' },
          { label: 'Network', value: 'WasLost Sovereignty Network' },
        ],
      },
      raise: {
        kicker: 'Raise',
        title: 'Seed Token Launch',
        lead: 'The seed round is the token launch. Status is pre-launch / waitlist. No committed amount is published.',
        body: [
          'The 100,000,000 $LOST in the Seed Token Launch sell at $0.001 each, raising $100,000 and implying a $1,000,000 fully diluted valuation at launch.',
          'The $100,000 seed is a proof round sized to secure the first flagship property, launch the marketplace, and launch the token. This view is not an offer.',
        ],
        bullets: [
          'Days 1–30: lock the target and begin SPV structuring',
          'Days 31–60: diligence, SPV formation, marketplace MVP',
          'Days 61–90: close into the SPV, record the deed, deploy $LOST',
        ],
        metrics: seedMetrics,
      },
    },
  },
  {
    slug: 'manitoulin-eco-park',
    listingName: 'Manitoulin Eco Park',
    shortName: 'Manitoulin Eco Park',
    location: 'Tehkummah, Ontario, Canada',
    setting: 'Dark Sky / Eco Park',
    badge: 'Network sample',
    sample: true,
    live: false,
    unitId: 2,
    pipeline: 300,
    spvStatus: 'Pre-launch',
    unitCode: 'UNIT EXIT',
    labCode: 'SANCTUARY LAB 02',
    image: '/images/manitoulin-eco-park.webp',
    imageAlt:
      'Star-filled night sky over a northern forest campground, representing a dark-sky eco-park',
    imageWidth: 1800,
    imageHeight: 1440,
    href: 'https://www.manitoulinecopark.com/',
    hrefLabel: 'manitoulinecopark.com',
    summary:
      'A verified sample from the founder database, sitting in the 300-founder onboarding pipeline.',
    views: {
      mission: {
        kicker: 'Mission',
        title: 'A verified network sample',
        lead: 'Manitoulin Eco Park is a verified founder-database sample, labeled here as a network sample.',
        body: [
          '268 deeded acres in Tehkummah, Ontario, Canada. Canada’s first commercial RASC Dark Sky Preserve, operating since 2021 with two campgrounds, cabins, bunkies, tipis, and astronomy programming.',
          'The listing shows how an operating destination sits in the WasLost catalogue. It is not presented as the flagship deed.',
        ],
        bullets: [
          '268 deeded acres',
          'RASC Dark Sky Preserve',
          'Operating since 2021',
        ],
        metrics: [
          { label: 'Land', value: '268 deeded acres' },
          { label: 'Designation', value: 'RASC Dark Sky Preserve' },
          { label: 'Operating', value: 'Since 2021' },
          { label: 'Program', value: 'Campgrounds, cabins, astronomy' },
        ],
      },
      thesis: {
        kicker: 'Thesis',
        title: 'Operating supply, catalogued',
        lead: 'WasLost starts with destination properties that already host guests, then builds discovery, booking, and ownership around them.',
        body: [
          'A dark-sky eco-park is the kind of unconventional stay traditional financing underserves: too small for institutional funds, too specific for generic booking channels.',
          'The network thesis is the same as the flagship: find the locale, book the stay, and, when a Sanctuary is ready, hold it in a dedicated SPV.',
        ],
        bullets: [
          'Verified listing details only',
          'No invented yield or raise math',
          'Public site: manitoulinecopark.com',
        ],
        metrics: [
          { label: 'Land', value: '268 deeded acres' },
          { label: 'Status', value: 'Network sample' },
          { label: 'Path', value: 'Discover · Book · Own' },
          { label: 'Source', value: 'Founder database' },
        ],
      },
      community: {
        kicker: 'Community',
        title: 'Onboarding class sample',
        lead: 'This card is a network sample. It does not name a founder, and it does not publish community counts.',
        body: [
          'Manitoulin Eco Park sits in the 300-founder onboarding pipeline as a verified sample from the founder database.',
          'Guests and landowners can join the waitlist for marketplace launch notes. No live community roster is published for this sample.',
        ],
        bullets: [
          'Labeled network sample',
          'No named founder on this card',
          'Waitlist for launch notes',
        ],
        metrics: [
          { label: 'Label', value: 'Network sample' },
          { label: 'Founder', value: 'Not listed' },
          { label: 'Access', value: 'Waitlist' },
          { label: 'Status', value: 'Pre-launch' },
        ],
      },
      raise: {
        kicker: 'Raise',
        title: 'Network seed, not a live raise',
        lead: 'Manitoulin Eco Park is a network sample. The Raise view shows the White Paper seed terms for WasLost, not a property-level offering.',
        body: [
          'Seed Token Launch: 10% / 100,000,000 $LOST at $0.001 for a $100,000 raise ($1M implied FDV). Status is pre-launch / waitlist. No committed or progress amount is shown.',
          'This view is not an offer. Join the existing waitlist for launch notes.',
        ],
        bullets: [
          'Same seed terms as the live tokenomics section',
          'No committed capital figure',
          'CTA goes to the existing waitlist',
        ],
        metrics: seedMetrics,
      },
    },
  },
]

export const listingBySlug = Object.fromEntries(
  listings.map((listing) => [listing.slug, listing]),
) as Record<PropertySlug, Listing>

export function isPropertySlug(value: string | undefined): value is PropertySlug {
  return value === 'wlsn-nicoya' || value === 'manitoulin-eco-park'
}

export function isDetailView(value: string | undefined): value is DetailView {
  return detailViews.includes(value as DetailView)
}

export function propertyPath(slug: PropertySlug, view: DetailView) {
  return `/properties/${slug}/${view}`
}
