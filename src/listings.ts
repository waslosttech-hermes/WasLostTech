import { tokenSupply } from './data'

export type PropertySlug = 'wlsn-nicoya' | '5d-earth-madeira'
export type DetailView = 'mission' | 'thesis' | 'community' | 'raise'
export type RaiseKind = 'seed' | 'introduction'

export const detailViews: DetailView[] = ['mission', 'thesis', 'community', 'raise']

export type FounderProfile = {
  name: string
  role: string
  handle?: string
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

export type ImageCredit = {
  caption: string
  attribution: string
  sourceHref: string
  license: string
  licenseHref: string
}

export type ReservedCentre = {
  name: string
  status: 'Reserved'
  note?: string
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
  nodeStatus?: string
  unitCode: string
  labCode: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imageCredit?: ImageCredit
  href?: string
  hrefLabel?: string
  founder?: FounderProfile
  summary: string
  raiseKind: RaiseKind
  reservedCentres?: ReservedCentre[]
  communityChannel?: string
  views: Record<DetailView, DetailContent>
}

const seedMetrics: DetailMetric[] = [
  { label: 'Seed Token Launch', value: `${tokenSupply.seedShare} · ${tokenSupply.seedTokens}` },
  { label: 'Launch price', value: tokenSupply.seedPrice },
  { label: 'Seed raise', value: tokenSupply.seedRaise },
  { label: 'Implied FDV', value: tokenSupply.fdv },
]

const networkThesisBody = [
  'WasLost is a network of intentional places. Each property is its own node, with its own offers, character, history, and participation terms, under shared goals, rules, ethics, and standards.',
  'People can take part by spending time at a node, investing once that is legally available, promoting or clipping, or using shared physical and digital resources. One network token is meant to open access across nodes. Each node decides what holders receive there.',
  'Value created at one node is partly redistributed to help seed new nodes. Ownership means belonging, contribution, and a stake in a better way of living. Community is the layer that connects places, holders, and people. The work is regenerative across economic, social, environmental, health, and community life together.',
  'The legal structure, blockchain choice, and smart contracts are being designed with counsel. This page does not name a chain or a finished structure.',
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
      'The flagship Sanctuary on the Rainforest / Pacific Coast. An off-grid glass place to discover, spend time, and, when the structure is ready, hold a stake in.',
    raiseKind: 'seed',
    views: {
      mission: {
        kicker: 'Mission',
        title: 'Record the first Sanctuary',
        lead: 'WLSN: Nicoya is the flagship Sanctuary WasLost is built to discover, book, and hold.',
        body: [
          'Off-grid glass sanctuary set on the Rainforest / Pacific Coast. A dedicated SPV, a recorded deed, and a live marketplace around one extraordinary place.',
          'The 90-day plan exists to complete one full cycle: secure a property, launch the marketplace, and launch the token.',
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
        title: 'A node in the network',
        lead: 'WLSN: Nicoya is the first Sanctuary node: its own place, inside a network of intentional places.',
        body: [
          'This Sanctuary keeps its own character, history, and offers. It sits under the same network-wide goals, rules, ethics, and standards as every other node.',
          ...networkThesisBody,
        ],
        bullets: [
          'Spend time, invest once legally available, promote or clip, or use shared resources',
          'One network token opens access; this node decides what holders receive here',
          'Legal structure, chain, and contracts are being designed with counsel',
        ],
        metrics: [
          { label: 'Role', value: 'Flagship Sanctuary' },
          { label: 'Network', value: 'WasLost nodes' },
          { label: 'Access', value: 'One network token' },
          { label: 'Structure', value: 'Designed with counsel' },
        ],
      },
      community: {
        kicker: 'Community',
        title: 'Waitlist before launch',
        lead: 'WasLost is pre-launch. Community is the layer that connects places, holders, and people, starting with the waitlist and the first Sanctuary.',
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
    slug: '5d-earth-madeira',
    listingName: '5D Earth Infolife Care Wellness Center',
    shortName: '5D Earth: Madeira',
    location: 'Near Pinheiro, Madeira, Portugal',
    setting: 'UNESCO Biosphere Reserve',
    badge: '5D Earth Centre 01',
    sample: false,
    live: false,
    unitId: 2,
    pipeline: 300,
    spvStatus: 'Pre-launch',
    nodeStatus: 'Reserved, in due diligence, not purchased',
    unitCode: 'PARTNER NODE',
    labCode: '5D EARTH CENTRE 01',
    image: '/images/properties/madeira-laurisilva.webp',
    imageAlt:
      'Illustrative view of Madeira laurisilva forest in fog. Not a photograph of the reserved parcel.',
    imageWidth: 1600,
    imageHeight: 1068,
    imageCredit: {
      caption: 'Illustrative: Madeira. Not the parcel.',
      attribution: 'Jnvalves, Wikimedia Commons',
      sourceHref: 'https://commons.wikimedia.org/wiki/File:O_Fanal,_Ilha_da_Madeira,_Portugal.jpg',
      license: 'CC BY-SA 3.0',
      licenseHref: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    founder: {
      name: 'William Vipinchandre',
      role: 'Founder & CEO, 5D Earth (Masterminding EDEN)',
      initials: 'WV',
      verified: false,
      portrait: '/images/founders/william-vipinchandre.jpg',
    },
    summary:
      'Partner Node for the 5D Earth Infolife Care Wellness Center in Madeira. Reserved near Pinheiro, in due diligence, and not purchased. William Vipinchandre’s vision joins eco wellness hospitality, a 360° Wellness & Longevity Center, retreat programmes, and the Infolife Care 5D app.',
    raiseKind: 'introduction',
    reservedCentres: [
      { name: 'Costa Rica', status: 'Reserved' },
      {
        name: 'Brazil',
        status: 'Reserved',
        note: 'Bahia / Salvador / Florianópolis farms under review',
      },
      { name: 'Tanzania', status: 'Reserved' },
      { name: 'Mozambique', status: 'Reserved' },
    ],
    communityChannel: '5D Earth community channel — opening soon',
    views: {
      mission: {
        kicker: 'Mission',
        title: 'A founder’s vision for Madeira',
        lead: 'William Vipinchandre describes the 5D Earth Infolife Care Wellness Center as a hybrid of physical and digital wellness, starting from a reserved site near Pinheiro, Madeira.',
        body: [
          'In his documents, the mission is to promote preventive health and longevity, support mental, emotional, and spiritual well-being, and work through environmentally responsible infrastructure. He writes that “abundance is created through service, innovation, and stewardship.”',
          'The centre has four parts. Eco wellness hospitality: 20 ecological tiny houses for short and long stays, biophilic architecture, and farm-to-table organic dining. A 360° Wellness & Longevity Center: spa, holistic healing such as meditation, mindfulness, and energy therapies, and longevity diagnostics. Retreat and corporate wellness programmes. And the Infolife Care 5D digital wellness app.',
          'His sustainability approach covers renewable energy, rainwater harvesting, natural materials, and regenerative land stewardship. The deck’s pillars are consciousness expansion, synergy with nature, healing through technology, conscious cities, education for consciousness, and Earth restoration.',
          'The entry-level home programme is Serenity Haven, William’s wellness real estate line, under the phrase “Elevate existing home.” Existing Madeira homes can be retrofitted for longevity with lighting, beds, and water systems.',
          'This is one founder’s vision for his centre. The land is reserved, in due diligence, and not purchased. His documents place the site inside a UNESCO Biosphere Reserve. Size is approximately 55 hectares, with the survey still pending. His plan is to open in 2027; that date is not confirmed.',
        ],
        bullets: [
          'Eco wellness hospitality: 20 ecological tiny houses, biophilic architecture, farm-to-table dining',
          '360° Wellness & Longevity Center: spa, holistic healing, longevity diagnostics',
          'Retreat and corporate wellness programmes',
          'Infolife Care 5D digital wellness app',
          'Serenity Haven: “Elevate existing home”',
        ],
        metrics: [
          { label: 'Role', value: 'Partner Node' },
          { label: 'Status', value: 'Reserved · due diligence' },
          { label: 'Land', value: 'Approx. 55 ha · survey pending' },
          { label: 'Target', value: 'Opening 2027 · not confirmed' },
        ],
      },
      thesis: {
        kicker: 'Thesis',
        title: 'How Madeira joins the network',
        lead: 'This centre is a Partner Node: its own place, offers, and participation terms, inside the WasLost network.',
        body: [
          'Madeira is the first of five reserved 5D Earth centres. Costa Rica, Brazil, Tanzania, and Mozambique are also reserved and none are purchased. The long-term vision is about 300 centres. Each centre keeps its own character. The network holds the shared goals, rules, ethics, and standards.',
          ...networkThesisBody,
        ],
        bullets: [
          'A node with its own offers, under shared network standards',
          'Spend time, invest once legally available, promote or clip, or use shared resources',
          'Value at one node helps seed the next nodes',
          'Legal structure, chain, and contracts are being designed with counsel',
        ],
        metrics: [
          { label: 'Node', value: '5D Earth Centre 01' },
          { label: 'Pipeline', value: 'Five reserved centres' },
          { label: 'Vision', value: 'About 300 centres' },
          { label: 'Structure', value: 'Designed with counsel' },
        ],
      },
      community: {
        kicker: 'Community',
        title: 'A channel still opening',
        lead: 'Community is how this centre meets the rest of the network: guests, holders, and people who want to take part.',
        body: [
          'The 5D Earth community channel is not open yet. This page holds a place for it. Join the waitlist for notes when the channel and the centre have something real to share.',
          'Madeira is the first reserved centre. The other four stay labeled Reserved, with no further detail except the Brazil note below.',
        ],
        bullets: [
          '5D Earth community channel — opening soon',
          'Four further centres reserved, none purchased',
          'Waitlist for launch notes',
        ],
        metrics: [
          { label: 'Channel', value: 'Opening soon' },
          { label: 'Access', value: 'Waitlist' },
          { label: 'Centres', value: 'Five reserved' },
          { label: 'Status', value: 'Pre-launch' },
        ],
      },
      raise: {
        kicker: 'Raise',
        title: 'Not open',
        lead: 'Not open. Private bridge by introduction only; no public offering.',
        body: [
          'There is no public raise for this node. An introduction is the only path, and it starts with the existing waitlist or owner inquiry.',
          'This view is not an offer or solicitation to buy any token, security, or interest in the land.',
        ],
        bullets: [
          'No public offering',
          'Introduction only',
          'No amounts published',
        ],
        metrics: [
          { label: 'Raise', value: 'Not open' },
          { label: 'Path', value: 'Introduction only' },
          { label: 'Offering', value: 'None public' },
          { label: 'SPV', value: 'Pre-launch' },
        ],
      },
    },
  },
]

export const listingBySlug = Object.fromEntries(
  listings.map((listing) => [listing.slug, listing]),
) as Record<PropertySlug, Listing>

export function isPropertySlug(value: string | undefined): value is PropertySlug {
  return value === 'wlsn-nicoya' || value === '5d-earth-madeira'
}

export function isDetailView(value: string | undefined): value is DetailView {
  return detailViews.includes(value as DetailView)
}

export function propertyPath(slug: PropertySlug, view: DetailView) {
  return `/properties/${slug}/${view}`
}

export function listingLabel(slug: string) {
  if (slug === 'wlsn-nicoya') return 'WLSN: Nicoya'
  if (slug === '5d-earth-madeira') return '5D Earth: Madeira'
  return 'WasLost network'
}
