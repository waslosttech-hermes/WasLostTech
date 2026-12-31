export type PayoutSplit = 'lost' | 'stay' | 'split'

export type FeedPost = {
  id: string
  author: string
  handle: string
  body: string
  tag: string
  votes: number
  replies: FeedReply[]
  createdAt: string
}

export type FeedReply = {
  id: string
  author: string
  body: string
  createdAt: string
}

export type ForumThread = {
  id: string
  title: string
  author: string
  body: string
  replies: FeedReply[]
  votes: number
}

export type StreamChatMessage = {
  id: string
  author: string
  body: string
}

export type StewardStream = {
  id: string
  title: string
  steward: string
  status: 'live' | 'replay'
  still: string
  stillAlt: string
  durationSec: number
  chat: StreamChatMessage[]
}

export type ClipRecord = {
  id: string
  streamId: string
  title: string
  startSec: number
  endSec: number
  payout: PayoutSplit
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
  clips: number
  note: string
}

export const demoFeed: FeedPost[] = [
  {
    id: 'post-canopy',
    author: 'Demo steward · Canopy',
    handle: '@demo.canopy',
    body: 'Fictional demo post: scouting a glass pavilion line above a Pacific cove. Notes only, no live booking.',
    tag: 'Field note',
    votes: 4,
    createdAt: 'Demo · 12m',
    replies: [
      {
        id: 'reply-canopy-1',
        author: '@demo.ridge',
        body: 'Demo reply: mark the access trail before dusk.',
        createdAt: 'Demo · 8m',
      },
    ],
  },
  {
    id: 'post-ledger',
    author: 'Demo steward · Ledger',
    handle: '@demo.ledger',
    body: 'Fictional demo post: clipping studio is a local preview. $LOST and Stay Time awards stay on this device.',
    tag: 'Studio',
    votes: 2,
    createdAt: 'Demo · 31m',
    replies: [],
  },
  {
    id: 'post-forum',
    author: 'Demo member · Tide',
    handle: '@demo.tide',
    body: 'Fictional demo post: forum threads below are seeded so posting, replies, and upvotes can be tried before a backend exists.',
    tag: 'Network',
    votes: 1,
    createdAt: 'Demo · 1h',
    replies: [],
  },
]

export const demoForum: ForumThread[] = [
  {
    id: 'thread-waitlist',
    title: 'Demo thread: what does the waitlist unlock?',
    author: '@demo.tide',
    body: 'Fictional forum thread. The live site waitlist is the real CTA. This board is a preview.',
    votes: 3,
    replies: [
      {
        id: 'thread-waitlist-1',
        author: '@demo.canopy',
        body: 'Demo reply: launch notes, first Sanctuary, and $LOST holder updates.',
        createdAt: 'Demo · 40m',
      },
    ],
  },
  {
    id: 'thread-clips',
    title: 'Demo thread: how clip payouts work in preview',
    author: '@demo.ledger',
    body: 'Fictional forum thread. Choose $LOST, Stay Time, or a 50-50 split. Awards update the local ledger only.',
    votes: 2,
    replies: [],
  },
]

export const demoStreams: StewardStream[] = [
  {
    id: 'stream-nicoya',
    title: 'Demo stream: Nicoya bluff watch',
    steward: 'Demo steward · Canopy',
    status: 'live',
    still: '/images/wlsn-nicoya.webp',
    stillAlt: 'Coastal bluff still used as a demo steward stream frame',
    durationSec: 720,
    chat: [
      { id: 'chat-1', author: '@demo.tide', body: 'Demo chat: holding on the overlook.' },
      { id: 'chat-2', author: '@demo.ridge', body: 'Demo chat: clip the last two minutes.' },
    ],
  },
  {
    id: 'stream-darksky',
    title: 'Demo stream: dark-sky camp notes',
    steward: 'Demo steward · Night',
    status: 'replay',
    still: '/images/manitoulin-eco-park.webp',
    stillAlt: 'Dark-sky campground still used as a demo steward stream frame',
    durationSec: 540,
    chat: [
      { id: 'chat-3', author: '@demo.night', body: 'Demo chat: astronomy window opens late.' },
    ],
  },
]

export const demoLeaderboard: LeaderboardRow[] = [
  { handle: '@demo.canopy', clips: 3, note: 'Fictional demo rank' },
  { handle: '@demo.ledger', clips: 2, note: 'Fictional demo rank' },
  { handle: '@demo.tide', clips: 1, note: 'Fictional demo rank' },
]

export const emptyLedger: LedgerState = {
  lost: 0,
  stayNights: 0,
  clips: 0,
}

export function payoutAwards(payout: PayoutSplit) {
  if (payout === 'lost') return { lostAward: 40, stayAward: 0 }
  if (payout === 'stay') return { lostAward: 0, stayAward: 2 }
  return { lostAward: 20, stayAward: 1 }
}
