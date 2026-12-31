import {
  demoBounties,
  demoLeaderboard,
  demoSkillStreams,
  demoStreams,
  demoThreads,
  emptyLedger,
  payoutAwards,
  type Bounty,
  type ClipRecord,
  type FeedChannel,
  type FeedReply,
  type ForumThread,
  type LeaderboardRow,
  type LedgerState,
  type PayoutSplit,
  type PlatformTarget,
  type PostType,
  type SkillStream,
  type StewardStream,
  type StreamChatMessage,
} from './demoNetwork'

const wait = (ms = 180) => new Promise((resolve) => window.setTimeout(resolve, ms))

let threadState: ForumThread[] = structuredClone(demoThreads)
let streamState: StewardStream[] = structuredClone(demoStreams)
let clipState: ClipRecord[] = []
let ledgerState: LedgerState = { ...emptyLedger }

function stamp() {
  return 'Just now'
}

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

export async function fetchThreads(channel: FeedChannel = 'all-signal') {
  await wait()
  const threads =
    channel === 'all-signal'
      ? threadState
      : threadState.filter((thread) => thread.channel === channel)
  return structuredClone(threads)
}

export async function createThread(input: {
  title: string
  body: string
  propertySlug: ForumThread['propertySlug']
  type: PostType
  channel: FeedChannel
}) {
  await wait()
  const thread: ForumThread = {
    id: uid('thread'),
    ...input,
    author: 'Guest',
    handle: '@guest',
    role: 'MEMBER',
    votes: 0,
    replies: [],
    createdAt: stamp(),
  }
  threadState = [thread, ...threadState]
  return structuredClone(thread)
}

export async function replyToThread(threadId: string, body: string) {
  await wait()
  const reply: FeedReply = {
    id: uid('reply'),
    author: 'Guest',
    handle: '@guest',
    role: 'MEMBER',
    body,
    createdAt: stamp(),
  }
  threadState = threadState.map((thread) =>
    thread.id === threadId ? { ...thread, replies: [...thread.replies, reply] } : thread,
  )
  return structuredClone(reply)
}

export async function upvoteThread(threadId: string) {
  await wait(80)
  threadState = threadState.map((thread) =>
    thread.id === threadId ? { ...thread, votes: thread.votes + 1 } : thread,
  )
  return structuredClone(threadState.find((thread) => thread.id === threadId) ?? null)
}

export async function fetchStreams() {
  await wait()
  return structuredClone(streamState)
}

export async function sendStreamChat(streamId: string, body: string) {
  await wait()
  const message: StreamChatMessage = {
    id: uid('chat'),
    author: '@guest',
    role: 'MEMBER',
    body,
  }
  streamState = streamState.map((stream) =>
    stream.id === streamId ? { ...stream, chat: [...stream.chat, message] } : stream,
  )
  return structuredClone(message)
}

export async function fetchLeaderboard(): Promise<LeaderboardRow[]> {
  await wait()
  return structuredClone(demoLeaderboard)
}

export async function fetchBounties(): Promise<Bounty[]> {
  await wait()
  return structuredClone(demoBounties)
}

export async function fetchSkillStreams(): Promise<SkillStream[]> {
  await wait()
  return structuredClone(demoSkillStreams)
}

export async function fetchLedger() {
  await wait()
  return { ledger: { ...ledgerState }, clips: structuredClone(clipState) }
}

export async function submitClip(input: {
  streamId: string
  title: string
  startSec: number
  endSec: number
  payout: PayoutSplit
  platform: PlatformTarget
}) {
  await wait(240)
  const awards = payoutAwards(input.payout)
  const clip: ClipRecord = {
    id: uid('clip'),
    ...input,
    ...awards,
  }
  clipState = [clip, ...clipState]
  ledgerState = {
    lost: ledgerState.lost + awards.lostAward,
    stayNights: Number((ledgerState.stayNights + awards.stayAward).toFixed(2)),
    clips: ledgerState.clips + 1,
  }
  const stream = streamState.find((item) => item.id === input.streamId)
  const thread: ForumThread = {
    id: uid('thread'),
    channel: 'clipping-bounties',
    propertySlug: stream?.propertySlug ?? 'global',
    title: input.title,
    author: 'Guest',
    handle: '@guest',
    role: 'CLIPPER',
    type: 'Clip Drop',
    body: 'Published a preview clip from the steward stream.',
    votes: 0,
    replies: [],
    createdAt: stamp(),
    clip: {
      duration: `${Math.max(1, Math.round(input.endSec - input.startSec))}s`,
      platform: input.platform,
      earned: `${awards.lostAward} $LOST / ${awards.stayAward} nights`,
    },
  }
  threadState = [thread, ...threadState]
  return { clip: structuredClone(clip), ledger: { ...ledgerState } }
}
