import NumberFlow from '@number-flow/react'
import { MessageSquare, Scissors, Trophy } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { DemoBanner } from '../components/DemoBanner'
import { DetailDrawer } from '../components/DetailDrawer'
import { PropertyFounderCard } from '../components/PropertyFounderCard'
import {
  createThread,
  fetchBounties,
  fetchLeaderboard,
  fetchLedger,
  fetchSkillStreams,
  fetchStreams,
  fetchThreads,
  replyToThread,
  sendStreamChat,
  submitClip,
  upvoteThread,
} from '../lib/api'
import {
  channels,
  emptyLedger,
  payoutLabel,
  type Bounty,
  type ClipRecord,
  type FeedChannel,
  type ForumThread,
  type LeaderboardRow,
  type LedgerState,
  type PayoutSplit,
  type PlatformTarget,
  type PostType,
  type SkillStream,
  type StewardStream,
} from '../lib/demoNetwork'
import { listingLabel, listings, type DetailView, type Listing, type PropertySlug } from '../listings'

type FeedTab = 'feed' | 'streams' | 'bounties' | 'ledger'

const postTypes: PostType[] = ['Discussion', 'Skill Share', 'Clip Drop', 'Steward Q&A']
const platforms: Array<{ id: PlatformTarget; label: string }> = [
  { id: 'x', label: 'X / Twitter' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'reels', label: 'IG Reels' },
  { id: 'shorts', label: 'YouTube Shorts' },
]

function formatClock(total: number) {
  const minutes = Math.floor(total / 60)
  const seconds = Math.floor(total % 60)
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function FeedPage() {
  const [tab, setTab] = useState<FeedTab>('feed')
  const [channel, setChannel] = useState<FeedChannel>('all-signal')
  const [sanctuary, setSanctuary] = useState<PropertySlug | 'all'>('all')
  const [threads, setThreads] = useState<ForumThread[]>([])
  const [streams, setStreams] = useState<StewardStream[]>([])
  const [leaders, setLeaders] = useState<LeaderboardRow[]>([])
  const [bounties, setBounties] = useState<Bounty[]>([])
  const [skills, setSkills] = useState<SkillStream[]>([])
  const [ledger, setLedger] = useState<LedgerState>(emptyLedger)
  const [clips, setClips] = useState<ClipRecord[]>([])
  const [activeStreamId, setActiveStreamId] = useState('')
  const [chatOpen, setChatOpen] = useState(true)
  const [studioOpen, setStudioOpen] = useState(false)
  const [preview, setPreview] = useState<{ listing: Listing; view: DetailView } | null>(null)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [composerSlug, setComposerSlug] = useState<PropertySlug>('wlsn-nicoya')
  const [postType, setPostType] = useState<PostType>('Discussion')
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({})
  const [chatBody, setChatBody] = useState('')
  const [clipTitle, setClipTitle] = useState('WLSN Glass Sanctuary Launch Cut')
  const [trimStart, setTrimStart] = useState(734)
  const [payout, setPayout] = useState<PayoutSplit>('split')
  const [platform, setPlatform] = useState<PlatformTarget>('x')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const activeStream = useMemo(
    () => streams.find((stream) => stream.id === activeStreamId) ?? streams[0],
    [streams, activeStreamId],
  )
  const featured = listings.find((listing) => listing.slug === (sanctuary === 'all' ? 'wlsn-nicoya' : sanctuary))
  const visibleThreads = threads.filter((thread) =>
    sanctuary === 'all' ? true : thread.propertySlug === sanctuary || thread.propertySlug === 'global',
  )
  const clipWindow = 30
  const trimEnd = trimStart + clipWindow

  const reload = useCallback(async () => {
    const [nextThreads, nextStreams, nextLeaders, nextBounties, nextSkills, nextLedger] = await Promise.all([
      fetchThreads(channel),
      fetchStreams(),
      fetchLeaderboard(),
      fetchBounties(),
      fetchSkillStreams(),
      fetchLedger(),
    ])
    setThreads(nextThreads)
    setStreams(nextStreams)
    setLeaders(nextLeaders)
    setBounties(nextBounties)
    setSkills(nextSkills)
    setLedger(nextLedger.ledger)
    setClips(nextLedger.clips)
    setActiveStreamId((current) => current || nextStreams[0]?.id || '')
  }, [channel])

  useEffect(() => {
    let cancelled = false
    async function load() {
      await reload()
      if (cancelled) return
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [reload])

  async function onPublish(event: FormEvent) {
    event.preventDefault()
    if (!title.trim() || !body.trim()) return
    setBusy(true)
    try {
      await createThread({
        title: title.trim(),
        body: body.trim(),
        propertySlug: composerSlug,
        type: postType,
        channel: channel === 'all-signal' ? 'steward-skills' : channel,
      })
      setTitle('')
      setBody('')
      await reload()
    } finally {
      setBusy(false)
    }
  }

  async function onReply(threadId: string) {
    const next = (replyDrafts[threadId] ?? '').trim()
    if (!next) return
    await replyToThread(threadId, next)
    setReplyDrafts((current) => ({ ...current, [threadId]: '' }))
    await reload()
  }

  async function onChat(event: FormEvent) {
    event.preventDefault()
    if (!activeStream || !chatBody.trim()) return
    await sendStreamChat(activeStream.id, chatBody.trim())
    setChatBody('')
    await reload()
  }

  async function onSubmitClip(event: FormEvent) {
    event.preventDefault()
    if (!activeStream) return
    const duration = trimEnd - trimStart
    if (duration < 15 || duration > 30) {
      setError('Clips must be 15 to 30 seconds.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      const result = await submitClip({
        streamId: activeStream.id,
        title: clipTitle.trim() || 'Sanctuary clip',
        startSec: trimStart,
        endSec: trimEnd,
        payout,
        platform,
      })
      setLedger(result.ledger)
      await reload()
      setStudioOpen(false)
    } catch {
      setError('Could not publish the clip.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="feed-page">
      <div className="wrap feed-shell">
        <header className="feed-hero">
          <div className="feed-hero-row">
            <div>
              <p className="mono muted">UNIT EXIT · SANCTUARY LAB 01</p>
              <h1 className="section-title">Sovereignty Network</h1>
            </div>
            <div className="balance-strip">
              <span className="mono">
                <NumberFlow value={ledger.lost} /> $LOST
              </span>
              <span className="mono">
                <NumberFlow value={ledger.stayNights} format={{ maximumFractionDigits: 2 }} /> Nights
              </span>
            </div>
          </div>
          <DemoBanner>
            Preview only. Posts, streams, clips, and balances stay on this device until a backend is wired.
          </DemoBanner>
        </header>

        <div className="feed-tabs" role="tablist" aria-label="Network sections">
          {(
            [
              ['feed', 'Feed'],
              ['streams', 'Streams'],
              ['bounties', 'Bounties'],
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
          <aside className={`feed-rail feed-rail-left${tab === 'ledger' ? ' is-open' : ''}`}>
            <section className="rail-card">
              <h2>Global channels</h2>
              <div className="channel-list">
                {channels.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`channel-btn${channel === item.id ? ' is-active' : ''}`}
                    onClick={() => setChannel(item.id)}
                  >
                    # {item.label}
                  </button>
                ))}
              </div>
            </section>
            <section className="rail-card">
              <h2>Sanctuary communities</h2>
              <button
                type="button"
                className={`sanctuary-btn${sanctuary === 'all' ? ' is-active' : ''}`}
                onClick={() => setSanctuary('all')}
              >
                All listings
              </button>
              {listings.map((listing) => (
                <button
                  key={listing.slug}
                  type="button"
                  className={`sanctuary-btn${sanctuary === listing.slug ? ' is-active' : ''}`}
                  onClick={() => setSanctuary(listing.slug)}
                >
                  <strong>{listing.shortName}</strong>
                  <span className="muted">
                    {listing.founder
                      ? `${listing.founder.name} • ${listing.slug === '5d-earth-madeira' ? 'Partner Node' : 'Founder'}`
                      : 'Network sample'}
                  </span>
                </button>
              ))}
            </section>
            <section className="rail-card">
              <h2>
                Stay Time unlock{' '}
                <span className="mono">
                  <NumberFlow value={ledger.stayNights} format={{ maximumFractionDigits: 2 }} /> / 3.00 Nights
                </span>
              </h2>
              <div className="progress-track" aria-hidden="true">
                <span style={{ width: `${Math.min(100, (ledger.stayNights / 3) * 100)}%` }} />
              </div>
              <p className="muted">Clip streams to add preview Stay Time on this device.</p>
            </section>
          </aside>

          <section className="feed-main is-open">
            {(tab === 'feed' || tab === 'streams') && activeStream ? (
              <article className={`stream-stage${tab === 'streams' || tab === 'feed' ? ' is-open' : ''}`}>
                <div className="stream-stage-head">
                  <h2>Live steward broadcasts</h2>
                  <div className="stream-switch">
                    {streams.map((stream) => (
                      <button
                        key={stream.id}
                        type="button"
                        className={activeStream.id === stream.id ? 'is-active' : ''}
                        onClick={() => setActiveStreamId(stream.id)}
                      >
                        {stream.steward}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="stream-still">
                  <img src={activeStream.still} alt={activeStream.stillAlt} />
                  <span className="live-pill">{activeStream.status === 'live' ? 'Live' : 'Replay'}</span>
                  <span className="demo-tag">DEMO</span>
                  <span className="watch-pill mono">{activeStream.watching} watching</span>
                </div>
                <div className="stream-meta">
                  <p className="mono muted">{activeStream.role}</p>
                  <h3>{activeStream.title}</h3>
                  <div className="skill-row">
                    {activeStream.skills.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="stream-cta-row">
                  <button type="button" className="btn btn-primary raise-shimmer" onClick={() => setStudioOpen(true)}>
                    <Scissors size={16} aria-hidden="true" /> Clip 30s Moment (+150 $LOST or +0.25 Nights)
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={() => setChatOpen((value) => !value)}>
                    <MessageSquare size={16} aria-hidden="true" />
                    {chatOpen ? 'Hide Live Chat' : 'Show Live Chat'}
                  </button>
                </div>
                {chatOpen ? (
                  <div className="stream-chat">
                    <ul>
                      {activeStream.chat.map((message) => (
                        <li key={message.id}>
                          <span className="role-badge">{message.role}</span> {message.author}: {message.body}
                        </li>
                      ))}
                    </ul>
                    <form className="reply-row" onSubmit={onChat}>
                      <input
                        value={chatBody}
                        onChange={(event) => setChatBody(event.target.value)}
                        placeholder="Ask the founder a question live..."
                        aria-label="Live chat message"
                      />
                      <button type="submit" className="btn btn-secondary">
                        Send
                      </button>
                    </form>
                  </div>
                ) : null}
                <p className="phase-slot mono">Phase-2 slot: LiveKit · Mux · Cloudflare Stream</p>
              </article>
            ) : null}

            {tab === 'feed' ? (
              <>
                <div className="mobile-channels" aria-label="Channels">
                  {channels.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`channel-btn${channel === item.id ? ' is-active' : ''}`}
                      onClick={() => setChannel(item.id)}
                    >
                      # {item.label}
                    </button>
                  ))}
                </div>
                <div className="mobile-sanctuaries" aria-label="Sanctuary communities">
                  <button
                    type="button"
                    className={`sanctuary-btn${sanctuary === 'all' ? ' is-active' : ''}`}
                    onClick={() => setSanctuary('all')}
                  >
                    All listings
                  </button>
                  {listings.map((listing) => (
                    <button
                      key={listing.slug}
                      type="button"
                      className={`sanctuary-btn${sanctuary === listing.slug ? ' is-active' : ''}`}
                      onClick={() => setSanctuary(listing.slug)}
                    >
                      {listing.shortName}
                    </button>
                  ))}
                </div>
                <form className="composer rail-card" onSubmit={onPublish}>
                  <h2>Drop signal to the network</h2>
                  <div className="composer-picks">
                    <select
                      value={composerSlug}
                      onChange={(event) => setComposerSlug(event.target.value as PropertySlug)}
                      aria-label="Sanctuary"
                    >
                      {listings.map((listing) => (
                        <option key={listing.slug} value={listing.slug}>
                          {listing.shortName}
                        </option>
                      ))}
                    </select>
                    <select
                      value={postType}
                      onChange={(event) => setPostType(event.target.value as PostType)}
                      aria-label="Post type"
                    >
                      {postTypes.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <input
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Headline or question for founders and stewards..."
                    aria-label="Thread title"
                  />
                  <textarea
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                    placeholder="Share a skill, clip breakdown, or governance thought..."
                    aria-label="Thread body"
                  />
                  <button type="submit" className="btn btn-primary" disabled={busy}>
                    Publish
                  </button>
                </form>

                {featured ? (
                  <PropertyFounderCard
                    listing={featured}
                    compact
                    onOpenView={(listing, view) => setPreview({ listing, view })}
                  />
                ) : null}

                {visibleThreads.map((thread) => (
                  <article className="feed-card" key={thread.id}>
                    <p className="thread-author">
                      <strong>{thread.author}</strong>
                      <span className="role-badge">{thread.role}</span>
                      <span className="muted">
                        {thread.createdAt} • {thread.type}
                      </span>
                    </p>
                    <h3>{thread.title}</h3>
                    <p>{thread.body}</p>
                    {thread.campaign ? (
                      <div className="campaign-chip">
                        <span>Active Clipping Campaign: {thread.campaign}</span>
                        <button type="button" className="btn btn-primary" onClick={() => setStudioOpen(true)}>
                          Launch Clip Studio
                        </button>
                      </div>
                    ) : null}
                    {thread.clip ? (
                      <div className="clip-embed">
                        <div className="clip-embed-still">
                          <img src="/images/wlsn-nicoya.webp" alt="" />
                          <span className="play-mark">▶</span>
                        </div>
                        <p className="mono muted">
                          {thread.clip.duration} • {thread.clip.platform} • {thread.clip.earned}
                        </p>
                      </div>
                    ) : null}
                    <div className="feed-card-actions">
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={async () => {
                          await upvoteThread(thread.id)
                          await reload()
                        }}
                      >
                        Like · {thread.votes}
                      </button>
                      <span className="muted">{thread.replies.length} Replies</span>
                    </div>
                    <ul className="reply-list">
                      {thread.replies.map((reply) => (
                        <li key={reply.id}>
                          <span className="role-badge">{reply.role}</span> {reply.handle} {reply.body}
                        </li>
                      ))}
                    </ul>
                    <div className="reply-row">
                      <input
                        value={replyDrafts[thread.id] ?? ''}
                        onChange={(event) =>
                          setReplyDrafts((current) => ({ ...current, [thread.id]: event.target.value }))
                        }
                        placeholder="Write a reply..."
                        aria-label={`Reply to ${thread.title}`}
                      />
                      <button type="button" className="btn btn-secondary" onClick={() => void onReply(thread.id)}>
                        Reply
                      </button>
                    </div>
                  </article>
                ))}
              </>
            ) : null}

            {tab === 'bounties' ? (
              <div className="rail-card">
                <h2>Active clipping campaigns</h2>
                {bounties.map((bounty) => (
                  <article className="bounty-card" key={bounty.id}>
                    <p className="mono muted">{bounty.property}</p>
                    <h3>{bounty.title}</h3>
                    <p className="muted">{bounty.pool}</p>
                    <button type="button" className="btn btn-primary" onClick={() => setStudioOpen(true)}>
                      Launch Clip Studio
                    </button>
                  </article>
                ))}
              </div>
            ) : null}

            {tab === 'ledger' ? (
              <div className="ledger-panel is-open">
                <h2>Reward ledger</h2>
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

          <aside className={`feed-rail feed-rail-right${tab === 'bounties' || tab === 'ledger' ? ' is-open' : ''}`}>
            <section className="rail-card">
              <h2>Active clipping bounties</h2>
              {bounties.map((bounty) => (
                <article className="bounty-mini" key={bounty.id}>
                  <strong>{bounty.title}</strong>
                  <span className="muted">{bounty.rate}</span>
                  <div className="progress-track" aria-hidden="true">
                    <span style={{ width: `${bounty.progress}%` }} />
                  </div>
                  <button type="button" className="text-link" onClick={() => setStudioOpen(true)}>
                    Clip now
                  </button>
                </article>
              ))}
            </section>
            <section className="rail-card">
              <h2>
                <Trophy size={16} aria-hidden="true" /> Attention-to-stay leaderboard
              </h2>
              <ol className="leader-list">
                {leaders.map((row, index) => (
                  <li key={row.handle}>
                    <span className="mono">0{index + 1}</span>
                    <span>{row.handle}</span>
                    <span className="muted">{row.reach}</span>
                    <span className="mono">
                      {row.nights} Nights · {row.lost} $LOST
                    </span>
                  </li>
                ))}
              </ol>
            </section>
            <section className="rail-card">
              <h2>Upcoming skill streams</h2>
              {skills.map((item) => (
                <article className="skill-stream" key={item.title}>
                  <p className="mono accent-status">{item.when}</p>
                  <strong>{item.title}</strong>
                  <span className="muted">{item.host}</span>
                </article>
              ))}
            </section>
          </aside>
        </div>
      </div>

      <DetailDrawer
        key={preview ? `${preview.listing.slug}-${preview.view}` : 'closed'}
        listing={preview?.listing ?? null}
        view={preview?.view ?? null}
        onClose={() => setPreview(null)}
      />

      {studioOpen && activeStream ? (
        <div className="drawer-root studio-root">
          <button
            type="button"
            className="drawer-backdrop"
            aria-label="Close clipping studio"
            onClick={() => setStudioOpen(false)}
          />
          <aside className="studio-modal" role="dialog" aria-modal="true" aria-labelledby="clip-title">
            <div className="drawer-head studio-head">
              <div className="studio-head-title">
                <h2 id="clip-title">Clipping Campaign Studio</h2>
                <span className="demo-tag">DEMO</span>
              </div>
              <button type="button" className="icon-btn" onClick={() => setStudioOpen(false)} aria-label="Close dialog">
                ×
              </button>
            </div>
            <div className="studio-source">
              <p className="mono muted">SOURCE // {listingLabel(activeStream.propertySlug)}</p>
              <p className="mono">
                {formatClock(trimStart)} – {formatClock(trimEnd)} ({clipWindow}s)
              </p>
            </div>
            <div className="waveform" aria-hidden="true">
              {Array.from({ length: 36 }, (_, index) => (
                <span
                  key={index}
                  className={index >= 16 && index <= 28 ? 'is-active' : ''}
                  style={{ height: `${28 + ((index * 17) % 36)}%` }}
                />
              ))}
            </div>
            <form className="clip-form" onSubmit={onSubmitClip}>
              <label className="field">
                Trim start
                <input
                  type="range"
                  min={0}
                  max={Math.max(0, activeStream.durationSec - clipWindow)}
                  value={trimStart}
                  onChange={(event) => setTrimStart(Number(event.target.value))}
                />
              </label>
              <label className="field">
                Viral hook title
                <input value={clipTitle} onChange={(event) => setClipTitle(event.target.value)} />
              </label>
              <fieldset className="choice-set">
                <legend>Distribution channel</legend>
                {platforms.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={platform === item.id ? 'is-active' : ''}
                    onClick={() => setPlatform(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </fieldset>
              <fieldset className="choice-set payout-modes">
                <legend>Reward payout mode</legend>
                {(
                  [
                    ['lost', 'Earn $LOST'],
                    ['stay', 'Earn Stay Time'],
                    ['split', '50/50 Split'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    className={payout === id ? 'is-active' : ''}
                    onClick={() => setPayout(id)}
                  >
                    <strong>{label}</strong>
                    <span>{payoutLabel(id)}</span>
                  </button>
                ))}
              </fieldset>
              <button type="submit" className="btn btn-primary raise-shimmer" disabled={busy}>
                Publish clip & claim base bounty ({payoutLabel(payout)})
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
        <dt>$LOST</dt>
        <dd className="mono">
          <NumberFlow value={ledger.lost} />
        </dd>
      </div>
      <div>
        <dt>Stay Time</dt>
        <dd className="mono">
          <NumberFlow value={ledger.stayNights} format={{ maximumFractionDigits: 2 }} suffix=" nights" />
        </dd>
      </div>
      <div>
        <dt>Clips</dt>
        <dd className="mono">
          <NumberFlow value={ledger.clips} />
        </dd>
      </div>
    </dl>
  )
}

function ClipList({ clips }: { clips: ClipRecord[] }) {
  if (clips.length === 0) return <p className="muted">No clips published yet.</p>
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
