export type PayoutSplit = 'lost' | 'stay' | 'split'
export type FeedChannel = 'all-signal' | 'clipping-bounties' | 'steward-skills' | 'spv-governance'
export type AuthorRole = 'FOUNDER' | 'STEWARD' | 'CLIPPER' | 'MEMBER'
export type PostType = 'Discussion' | 'Skill Share' | 'Clip Drop' | 'Steward Q&A'
export type PlatformTarget = 'x' | 'tiktok' | 'reels' | 'shorts'

export type FeedReply = {
  id: string
  author: string
  handle: string
  role: AuthorRole
  body: string
  createdAt: string
}

export type ClipAttachment = {
  duration: string
  platform: string
  earned: string
}

export type ForumThread = {
  id: string
  channel: FeedChannel
  propertySlug: 'wlsn-nicoya' | '5d-earth-madeira' | 'global'
  title: string
  author: string
  handle: string
  role: AuthorRole
  type: PostType
  body: string
  votes: number
  replies: FeedReply[]
  createdAt: string
  clip?: ClipAttachment
  campaign?: string
}

export type StreamChatMessage = {
  id: string
  author: string
  role: AuthorRole
  body: string
}

export type StewardStream = {
  id: string
  title: string
  steward: string
  role: string
  propertySlug: 'wlsn-nicoya' | '5d-earth-madeira'
  status: 'live' | 'replay'
  still: string
  stillAlt: string
  durationSec: number
  watching: number
  skills: string[]
  chat: StreamChatMessage[]
}

export type ClipRecord = {
  id: string
  streamId: string
  title: string
  startSec: number
  endSec: number
  payout: PayoutSplit
  platform: PlatformTarget
  lostAward: number
  stayAward: number
}

export type LedgerState = {
  lost: number
  stayNights: number
  clips: number
}

export type LeaderboardRow = {
  handle: string
  reach: string
  nights: number
  lost: number
}

export type Bounty = {
  id: string
  title: string
  property: string
  pool: string
  rate: string
  progress: number
}

export type SkillStream = {
  when: string
  title: string
  host: string
}

export const channels: Array<{ id: FeedChannel; label: string }> = [
  { id: 'all-signal', label: 'all-signal' },
  { id: 'clipping-bounties', label: 'clipping-bounties' },
  { id: 'steward-skills', label: 'steward-skills' },
  { id: 'spv-governance', label: 'spv-governance' },
]

export const demoThreads: ForumThread[] = [
  {
    id: 'thread-spv',
    channel: 'steward-skills',
    propertySlug: 'wlsn-nicoya',
    title: 'How the Nicoya SPV path is sequenced before the deed is recorded',
    author: 'M. Robinson',
    handle: '@mrobinson_wlsn',
    role: 'FOUNDER',
    type: 'Skill Share',
    body: 'The 90-day plan locks a target, forms the SPV, and records the deed. Clipping notes from the bluff walk stay in this preview until a backend is wired.',
    votes: 18,
    createdAt: '14m ago',
    campaign: 'WLSN Glass Sanctuary Launch Cut',
    replies: [
      {
        id: 'reply-spv-1',
        author: 'Kieran V.',
        handle: '@kieran_v',
        role: 'CLIPPER',
        body: 'The sequence is clear. I clipped the overlook walk for a 30-second cut.',
        createdAt: '9m ago',
      },
      {
        id: 'reply-spv-2',
        author: 'Island steward',
        handle: '@island_steward',
        role: 'STEWARD',
        body: 'Same preview checklist can sit beside the Madeira partner node once that channel opens.',
        createdAt: '4m ago',
      },
    ],
  },
  {
    id: 'thread-clip',
    channel: 'clipping-bounties',
    propertySlug: 'wlsn-nicoya',
    title: 'Clipped the sunset glass-wall reveal from the bluff walk',
    author: 'Nova Clips',
    handle: '@nova_clips',
    role: 'CLIPPER',
    type: 'Clip Drop',
    body: 'Pulled the moment the Pacific fog cleared over the ridge. Preview clip only.',
    votes: 24,
    createdAt: '1h ago',
    clip: { duration: '0:28', platform: 'X / Twitter', earned: 'Preview award' },
    replies: [],
  },
  {
    id: 'thread-madeira',
    channel: 'spv-governance',
    propertySlug: '5d-earth-madeira',
    title: 'How should a reserved partner node show up in the network feed?',
    author: 'Island steward',
    handle: '@island_steward',
    role: 'STEWARD',
    type: 'Discussion',
    body: '5D Earth: Madeira is reserved, in due diligence, and not purchased. This thread is a preview of how community notes could sit beside the listing. No founder quotes are published here.',
    votes: 11,
    createdAt: '3h ago',
    replies: [],
  },
]

export const demoStreams: StewardStream[] = [
  {
    id: 'stream-nicoya',
    title: 'Off-grid glass architecture and solar microgrid walk',
    steward: 'M. Robinson',
    role: 'Founder • WLSN',
    propertySlug: 'wlsn-nicoya',
    status: 'live',
    still: '/images/wlsn-nicoya.webp',
    stillAlt: 'Coastal bluff still used as a steward stream frame',
    durationSec: 764,
    watching: 42,
    skills: ['Off-grid solar', 'SPV architecture'],
    chat: [
      {
        id: 'chat-1',
        author: '@sol_nomad',
        role: 'CLIPPER',
        body: 'That glass overhang view of the Pacific is unreal. Clipping the inverter check now.',
      },
      {
        id: 'chat-2',
        author: 'M. Robinson',
        role: 'FOUNDER',
        body: 'Appreciate you tuning in. This walk is a preview stream, not a live broadcast.',
      },
      {
        id: 'chat-3',
        author: '@maya_builds',
        role: 'MEMBER',
        body: 'How is the battery bank sized for the rainy season?',
      },
    ],
  },
  {
    id: 'stream-madeira',
    title: 'Illustrative Madeira landscape notes for the reserved centre',
    steward: 'Island steward',
    role: 'Steward • 5D Earth: Madeira',
    propertySlug: '5d-earth-madeira',
    status: 'replay',
    still: '/images/properties/madeira-laurisilva.webp',
    stillAlt: 'Illustrative Madeira laurisilva still used as a steward stream frame',
    durationSec: 540,
    watching: 11,
    skills: ['Partner node notes'],
    chat: [
      {
        id: 'chat-4',
        author: '@island_steward',
        role: 'STEWARD',
        body: 'Preview only. The Madeira still is illustrative, not the parcel.',
      },
    ],
  },
]

export const demoBounties: Bounty[] = [
  {
    id: 'bounty-nicoya',
    title: 'WLSN Glass Sanctuary Launch Cut',
    property: 'WLSN: Nicoya',
    pool: 'Preview pool',
    rate: 'Base bounty on publish',
    progress: 62,
  },
  {
    id: 'bounty-madeira',
    title: 'Madeira Centre Preview Cut',
    property: '5D Earth: Madeira',
    pool: 'Preview pool',
    rate: 'Base bounty on publish',
    progress: 38,
  },
]

export const demoLeaderboard: LeaderboardRow[] = [
  { handle: '@nova_clips', reach: 'Preview reach', nights: 1.5, lost: 220 },
  { handle: '@kieran_v', reach: 'Preview reach', nights: 1.1, lost: 160 },
  { handle: '@sol_nomad', reach: 'Preview reach', nights: 0.8, lost: 110 },
]

export const demoSkillStreams: SkillStream[] = [
  { when: 'Today • 18:00 EST', title: 'Glass pavilion solar walk', host: 'M. Robinson • WLSN: Nicoya' },
  {
    when: 'Tomorrow • 14:00 EST',
    title: 'Partner node preview notes',
    host: 'Island steward • 5D Earth: Madeira',
  },
]

export const emptyLedger: LedgerState = {
  lost: 0,
  stayNights: 0,
  clips: 0,
}

export function payoutAwards(payout: PayoutSplit) {
  if (payout === 'lost') return { lostAward: 150, stayAward: 0 }
  if (payout === 'stay') return { lostAward: 0, stayAward: 0.25 }
  return { lostAward: 75, stayAward: 0.13 }
}

export function payoutLabel(payout: PayoutSplit) {
  const awards = payoutAwards(payout)
  if (payout === 'lost') return `+${awards.lostAward} $LOST`
  if (payout === 'stay') return `+${awards.stayAward} Nights`
  return `+${awards.lostAward} $LOST / +${awards.stayAward} Nights`
}
