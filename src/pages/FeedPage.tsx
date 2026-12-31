import NumberFlow from '@number-flow/react'
import { Radio, Scissors, Trophy } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { DemoBanner } from '../components/DemoBanner'
import {
  createFeedPost,
  createForumThread,
  fetchFeed,
  fetchForum,
  fetchLeaderboard,
  fetchLedger,
  fetchStreams,
  replyToFeedPost,
  replyToForumThread,
  sendStreamChat,
  submitClip,
  upvoteFeedPost,
  upvoteForumThread,
} from '../lib/api'
import type {
  ClipRecord,
  FeedPost,
  ForumThread,
  LeaderboardRow,
  LedgerState,
  PayoutSplit,
  StewardStream,
} from '../lib/demoNetwork'
import { emptyLedger } from '../lib/demoNetwork'

type FeedTab = 'feed' | 'forum' | 'streams' | 'ledger'

function formatClock(total: number) {
  const minutes = Math.floor(total / 60)
  const seconds = Math.floor(total % 60)
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function FeedPage() {
  const [tab, setTab] = useState<FeedTab>('feed')
  const [feed, setFeed] = useState<FeedPost[]>([])
  const [forum, setForum] = useState<ForumThread[]>([])
  const [streams, setStreams] = useState<StewardStream[]>([])
  const [leaders, setLeaders] = useState<LeaderboardRow[]>([])
  const [ledger, setLedger] = useState<LedgerState>(emptyLedger)
  const [clips, setClips] = useState<ClipRecord[]>([])
  const [activeStreamId, setActiveStreamId] = useState<string>('')
  const [studioOpen, setStudioOpen] = useState(false)
  const [postBody, setPostBody] = useState('')
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({})
  const [threadTitle, setThreadTitle] = useState('')
  const [threadBody, setThreadBody] = useState('')
  const [chatBody, setChatBody] = useState('')
  const [clipTitle, setClipTitle] = useState('Demo clip')
  const [clipStart, setClipStart] = useState(30)
  const [clipEnd, setClipEnd] = useState(90)
  const [payout, setPayout] = useState<PayoutSplit>('split')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const activeStream = useMemo(
    () => streams.find((stream) => stream.id === activeStreamId) ?? streams[0],
    [streams, activeStreamId],
  )

  useEffect(() => {
    let cancelled = false
    async function load() {
      const [nextFeed, nextForum, nextStreams, nextLeaders, nextLedger] = await Promise.all([
        fetchFeed(),
        fetchForum(),
        fetchStreams(),
        fetchLeaderboard(),
        fetchLedger(),
      ])
      if (cancelled) return
      setFeed(nextFeed)
      setForum(nextForum)
      setStreams(nextStreams)
      setLeaders(nextLeaders)
      setLedger(nextLedger.ledger)
      setClips(nextLedger.clips)
      setActiveStreamId(nextStreams[0]?.id ?? '')
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [])

  async function onCreatePost(event: FormEvent) {
    event.preventDefault()
    const body = postBody.trim()
    if (!body) return
    setBusy(true)
    setError(null)
    try {
      await createFeedPost(body)
      setFeed(await fetchFeed())
      setPostBody('')
    } catch {
      setError('Could not save the demo post.')
    } finally {
      setBusy(false)
    }
  }

  async function onReply(postId: string) {
    const body = (replyDrafts[postId] ?? '').trim()
    if (!body) return
    await replyToFeedPost(postId, body)
    setFeed(await fetchFeed())
    setReplyDrafts((current) => ({ ...current, [postId]: '' }))
  }

  async function onCreateThread(event: FormEvent) {
    event.preventDefault()
    if (!threadTitle.trim() || !threadBody.trim()) return
    await createForumThread(threadTitle.trim(), threadBody.trim())
    setForum(await fetchForum())
    setThreadTitle('')
    setThreadBody('')
  }

  async function onForumReply(threadId: string) {
    const body = (replyDrafts[threadId] ?? '').trim()
    if (!body) return
    await replyToForumThread(threadId, body)
    setForum(await fetchForum())
    setReplyDrafts((current) => ({ ...current, [threadId]: '' }))
  }

  async function onChat(event: FormEvent) {
    event.preventDefault()
    if (!activeStream || !chatBody.trim()) return
    await sendStreamChat(activeStream.id, chatBody.trim())
    setStreams(await fetchStreams())
    setChatBody('')
  }

  async function onSubmitClip(event: FormEvent) {
    event.preventDefault()
    if (!activeStream) return
    if (clipEnd <= clipStart) {
      setError('Clip out-point must be after the in-point.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      const result = await submitClip({
        streamId: activeStream.id,
        title: clipTitle.trim() || 'Demo clip',
        startSec: clipStart,
        endSec: clipEnd,
        payout,
      })
      setLedger(result.ledger)
      const next = await fetchLedger()
      setClips(next.clips)
    } catch {
      setError('Could not save the demo clip.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="feed-page">
      <div className="wrap feed-shell">
        <header className="feed-hero">
          <p className="mono muted">UNIT EXIT · SANCTUARY LAB 01</p>
          <h1 className="section-title">Sovereignty Network</h1>
          <p className="prose">
            Unified feed, forum, and steward streams. Every post, vote, chat line, and clip on this
            page is a local demo preview.
          </p>
          <DemoBanner />
        </header>

        <div className="feed-tabs" role="tablist" aria-label="Network sections">
          {(
            [
              ['feed', 'Feed'],
              ['forum', 'Forum'],
              ['streams', 'Streams'],
              ['ledger', 'Ledger'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={`feed-tab${tab === id ? ' is-active' : ''}`}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="feed-layout">
          <aside className={`feed-rail feed-rail-left${tab === 'streams' ? ' is-open' : ''}`}>
            <h2>
              <Radio size={18} aria-hidden="true" /> Steward streams
            </h2>
            <DemoBanner>Demo preview. Illustrated stills stand in for a phase-2 live slot.</DemoBanner>
            <ul className="stream-list">
              {streams.map((stream) => (
                <li key={stream.id}>
                  <button
                    type="button"
                    className={`stream-pick${activeStream?.id === stream.id ? ' is-active' : ''}`}
                    onClick={() => {
                      setActiveStreamId(stream.id)
                      setTab('streams')
                    }}
                  >
                    <img src={stream.still} alt="" width={160} height={90} />
                    <span>
                      <strong>{stream.title}</strong>
                      <span className="mono muted">
                        {stream.status === 'live' ? 'Demo live' : 'Demo replay'} · {stream.steward}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="phase-slot mono">Phase-2 slot: LiveKit · Mux · Cloudflare Stream</p>
          </aside>

          <section
            className={`feed-main${
              tab === 'feed' || tab === 'forum' || tab === 'streams' || tab === 'ledger' ? ' is-open' : ''
            }`}
          >
            {tab !== 'forum' && tab !== 'streams' && tab !== 'ledger' ? (
              <div className="feed-column">
                <h2>Network feed</h2>
                <form className="composer" onSubmit={onCreatePost}>
                  <label className="sr-only" htmlFor="feed-post">
                    Write a demo post
                  </label>
                  <textarea
                    id="feed-post"
                    value={postBody}
                    onChange={(event) => setPostBody(event.target.value)}
                    placeholder="Write a demo post. It stays in local preview state."
                  />
                  <button type="submit" className="btn btn-primary" disabled={busy}>
                    Post preview
                  </button>
                </form>
                {feed.map((post) => (
                  <article className="feed-card" key={post.id}>
                    <p className="mono muted">
                      {post.author} · {post.createdAt} · {post.tag}
                    </p>
                    <p>{post.body}</p>
                    <div className="feed-card-actions">
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={async () => {
                          await upvoteFeedPost(post.id)
                          setFeed(await fetchFeed())
                        }}
                      >
                        Upvote · {post.votes}
                      </button>
                    </div>
                    <ul className="reply-list">
                      {post.replies.map((reply) => (
                        <li key={reply.id}>
                          <span className="mono muted">{reply.author}</span> {reply.body}
                        </li>
                      ))}
                    </ul>
                    <div className="reply-row">
                      <input
                        value={replyDrafts[post.id] ?? ''}
                        onChange={(event) =>
                          setReplyDrafts((current) => ({ ...current, [post.id]: event.target.value }))
                        }
                        placeholder="Reply in demo preview"
                        aria-label={`Reply to ${post.author}`}
                      />
                      <button type="button" className="btn btn-secondary" onClick={() => void onReply(post.id)}>
                        Reply
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : null}

            {tab === 'forum' || tab === 'feed' ? (
              <div className={`feed-column forum-column${tab === 'feed' ? ' desktop-only' : ''}`}>
                <h2>Forum</h2>
                <form className="composer" onSubmit={onCreateThread}>
                  <input
                    value={threadTitle}
                    onChange={(event) => setThreadTitle(event.target.value)}
                    placeholder="Demo thread title"
                    aria-label="Demo thread title"
                  />
                  <textarea
                    value={threadBody}
                    onChange={(event) => setThreadBody(event.target.value)}
                    placeholder="Demo thread body"
                    aria-label="Demo thread body"
                  />
                  <button type="submit" className="btn btn-primary">
                    Start thread
                  </button>
                </form>
                {forum.map((thread) => (
                  <article className="feed-card" key={thread.id}>
                    <h3>{thread.title}</h3>
                    <p className="mono muted">{thread.author}</p>
                    <p>{thread.body}</p>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={async () => {
                        await upvoteForumThread(thread.id)
                        setForum(await fetchForum())
                      }}
                    >
                      Upvote · {thread.votes}
                    </button>
                    <ul className="reply-list">
                      {thread.replies.map((reply) => (
                        <li key={reply.id}>
                          <span className="mono muted">{reply.author}</span> {reply.body}
                        </li>
                      ))}
                    </ul>
                    <div className="reply-row">
                      <input
                        value={replyDrafts[thread.id] ?? ''}
                        onChange={(event) =>
                          setReplyDrafts((current) => ({
                            ...current,
                            [thread.id]: event.target.value,
                          }))
                        }
                        placeholder="Reply in demo preview"
                        aria-label={`Reply to ${thread.title}`}
                      />
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => void onForumReply(thread.id)}
                      >
                        Reply
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : null}

            {activeStream ? (
              <div className={`stream-stage${tab === 'streams' ? ' is-open' : ''}`}>
                <DemoBanner>Demo preview. This player is a still frame with a phase-2 live slot.</DemoBanner>
                <div className="stream-still">
                  <img src={activeStream.still} alt={activeStream.stillAlt} />
                  <span className="live-pill">{activeStream.status === 'live' ? 'Demo live' : 'Demo replay'}</span>
                </div>
                <h2>{activeStream.title}</h2>
                <p className="muted">{activeStream.steward}</p>
                <div className="stream-chat">
                  <h3>Chat</h3>
                  <ul>
                    {activeStream.chat.map((message) => (
                      <li key={message.id}>
                        <span className="mono">{message.author}</span> {message.body}
                      </li>
                    ))}
                  </ul>
                  <form className="reply-row" onSubmit={onChat}>
                    <input
                      value={chatBody}
                      onChange={(event) => setChatBody(event.target.value)}
                      placeholder="Demo chat message"
                      aria-label="Demo chat message"
                    />
                    <button type="submit" className="btn btn-secondary">
                      Send
                    </button>
                  </form>
                </div>
                <button type="button" className="btn btn-primary" onClick={() => setStudioOpen(true)}>
                  <Scissors size={16} aria-hidden="true" /> Open clipping studio
                </button>
              </div>
            ) : null}

            {tab === 'ledger' ? (
              <div className="ledger-panel is-open">
                <h2>Reward ledger</h2>
                <DemoBanner>Demo preview. Rolling totals are local only.</DemoBanner>
                <LedgerFigures ledger={ledger} />
                <ClipList clips={clips} />
              </div>
            ) : null}

            {error ? (
              <p className="field-error" role="alert">
                {error}
              </p>
            ) : null}
          </section>

          <aside className={`feed-rail feed-rail-right${tab === 'ledger' ? ' is-open' : ''}`}>
            <h2>
              <Trophy size={18} aria-hidden="true" /> Demo leaderboard
            </h2>
            <ol className="leader-list">
              {leaders.map((row) => (
                <li key={row.handle}>
                  <span className="mono">{row.handle}</span>
                  <span>{row.clips} demo clips</span>
                  <span className="muted">{row.note}</span>
                </li>
              ))}
            </ol>
            <h2>Reward ledger</h2>
            <LedgerFigures ledger={ledger} />
            <ClipList clips={clips} />
          </aside>
        </div>
      </div>

      {studioOpen && activeStream ? (
        <div className="drawer-root" data-open="true">
          <button
            type="button"
            className="drawer-backdrop"
            aria-label="Close clipping studio"
            onClick={() => setStudioOpen(false)}
          />
          <aside className="drawer-panel clip-studio" role="dialog" aria-modal="true" aria-labelledby="clip-title">
            <div className="drawer-head">
              <div>
                <p className="mono muted">Clipping studio</p>
                <h2 id="clip-title">{activeStream.title}</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setStudioOpen(false)} aria-label="Close dialog">
                ×
              </button>
            </div>
            <DemoBanner>Demo preview. Clip submit updates the local ledger only.</DemoBanner>
            <div className="stream-still">
              <img src={activeStream.still} alt={activeStream.stillAlt} />
            </div>
            <form className="clip-form" onSubmit={onSubmitClip}>
              <label className="field">
                Clip title
                <input value={clipTitle} onChange={(event) => setClipTitle(event.target.value)} />
              </label>
              <label className="field">
                In point · {formatClock(clipStart)}
                <input
                  type="range"
                  min={0}
                  max={activeStream.durationSec - 1}
                  value={clipStart}
                  onChange={(event) => setClipStart(Number(event.target.value))}
                />
              </label>
              <label className="field">
                Out point · {formatClock(clipEnd)}
                <input
                  type="range"
                  min={1}
                  max={activeStream.durationSec}
                  value={clipEnd}
                  onChange={(event) => setClipEnd(Number(event.target.value))}
                />
              </label>
              <fieldset className="payout-set">
                <legend>Payout</legend>
                {(
                  [
                    ['lost', '$LOST'],
                    ['stay', 'Stay Time'],
                    ['split', '50-50'],
                  ] as const
                ).map(([id, label]) => (
                  <label key={id}>
                    <input
                      type="radio"
                      name="payout"
                      checked={payout === id}
                      onChange={() => setPayout(id)}
                    />
                    {label}
                  </label>
                ))}
              </fieldset>
              <button type="submit" className="btn btn-primary raise-shimmer" disabled={busy}>
                Submit demo clip
              </button>
            </form>
            <LedgerFigures ledger={ledger} />
          </aside>
        </div>
      ) : null}
    </div>
  )
}

function LedgerFigures({ ledger }: { ledger: LedgerState }) {
  return (
    <dl className="ledger-figures">
      <div>
        <dt>Demo $LOST</dt>
        <dd className="mono">
          <NumberFlow value={ledger.lost} />
        </dd>
      </div>
      <div>
        <dt>Demo Stay Time</dt>
        <dd className="mono">
          <NumberFlow value={ledger.stayNights} suffix=" nights" />
        </dd>
      </div>
      <div>
        <dt>Demo clips</dt>
        <dd className="mono">
          <NumberFlow value={ledger.clips} />
        </dd>
      </div>
    </dl>
  )
}

function ClipList({ clips }: { clips: ClipRecord[] }) {
  if (clips.length === 0) {
    return <p className="muted">No demo clips submitted yet.</p>
  }
  return (
    <ul className="clip-list">
      {clips.map((clip) => (
        <li key={clip.id}>
          <strong>{clip.title}</strong>
          <span className="mono muted">
            {formatClock(clip.startSec)}–{formatClock(clip.endSec)} · {clip.payout}
          </span>
        </li>
      ))}
    </ul>
  )
}
