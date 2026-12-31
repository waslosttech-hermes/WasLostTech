import {
  demoFeed,
  demoForum,
  demoLeaderboard,
  demoStreams,
  emptyLedger,
  payoutAwards,
  type ClipRecord,
  type FeedPost,
  type FeedReply,
  type ForumThread,
  type LeaderboardRow,
  type LedgerState,
  type PayoutSplit,
  type StewardStream,
  type StreamChatMessage,
} from './demoNetwork'

const wait = (ms = 180) => new Promise((resolve) => window.setTimeout(resolve, ms))

let feedState: FeedPost[] = structuredClone(demoFeed)
let forumState: ForumThread[] = structuredClone(demoForum)
let streamState: StewardStream[] = structuredClone(demoStreams)
let clipState: ClipRecord[] = []
let ledgerState: LedgerState = { ...emptyLedger }

function stamp() {
  return `Demo · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
}

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

export async function fetchFeed() {
  await wait()
  return structuredClone(feedState)
}

export async function createFeedPost(body: string) {
  await wait()
  const post: FeedPost = {
    id: uid('post'),
    author: 'Demo guest',
    handle: '@demo.guest',
    body,
    tag: 'Preview',
    votes: 0,
    replies: [],
    createdAt: stamp(),
  }
  feedState = [post, ...feedState]
  return structuredClone(post)
}

export async function replyToFeedPost(postId: string, body: string) {
  await wait()
  const reply: FeedReply = {
    id: uid('reply'),
    author: '@demo.guest',
    body,
    createdAt: stamp(),
  }
  feedState = feedState.map((post) =>
    post.id === postId ? { ...post, replies: [...post.replies, reply] } : post,
  )
  return structuredClone(reply)
}

export async function upvoteFeedPost(postId: string) {
  await wait(80)
  feedState = feedState.map((post) =>
    post.id === postId ? { ...post, votes: post.votes + 1 } : post,
  )
  return structuredClone(feedState.find((post) => post.id === postId) ?? null)
}

export async function fetchForum() {
  await wait()
  return structuredClone(forumState)
}

export async function createForumThread(title: string, body: string) {
  await wait()
  const thread: ForumThread = {
    id: uid('thread'),
    title,
    author: '@demo.guest',
    body,
    replies: [],
    votes: 0,
  }
  forumState = [thread, ...forumState]
  return structuredClone(thread)
}

export async function replyToForumThread(threadId: string, body: string) {
  await wait()
  const reply: FeedReply = {
    id: uid('reply'),
    author: '@demo.guest',
    body,
    createdAt: stamp(),
  }
  forumState = forumState.map((thread) =>
    thread.id === threadId ? { ...thread, replies: [...thread.replies, reply] } : thread,
  )
  return structuredClone(reply)
}

export async function upvoteForumThread(threadId: string) {
  await wait(80)
  forumState = forumState.map((thread) =>
    thread.id === threadId ? { ...thread, votes: thread.votes + 1 } : thread,
  )
  return structuredClone(forumState.find((thread) => thread.id === threadId) ?? null)
}

export async function fetchStreams() {
  await wait()
  return structuredClone(streamState)
}

export async function sendStreamChat(streamId: string, body: string) {
  await wait()
  const message: StreamChatMessage = {
    id: uid('chat'),
    author: '@demo.guest',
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
    stayNights: ledgerState.stayNights + awards.stayAward,
    clips: ledgerState.clips + 1,
  }
  return { clip: structuredClone(clip), ledger: { ...ledgerState } }
}
