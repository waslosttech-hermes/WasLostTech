import NumberFlow from '@number-flow/react'
import {
  ArrowUpRight,
  BadgeCheck,
  Compass,
  FileText,
  MapPin,
  Users,
  Zap,
} from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import { detailViews, type DetailView, type Listing } from '../listings'
import { FounderPortrait } from './FounderPortrait'
import { ImageCreditLine } from './ListingNotes'

const viewMeta: Record<DetailView, { label: string; icon: typeof Compass }> = {
  mission: { label: 'Mission Statement', icon: Compass },
  thesis: { label: 'Thesis', icon: FileText },
  community: { label: 'Community', icon: Users },
  raise: { label: 'Raise', icon: Zap },
}

type PropertyFounderCardProps = {
  listing: Listing
  onOpenView: (listing: Listing, view: DetailView) => void
  compact?: boolean
}

export function PropertyFounderCard({ listing, onOpenView, compact = false }: PropertyFounderCardProps) {
  const cardRef = useRef<HTMLElement>(null)

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--gx', `${event.clientX - rect.left}px`)
    card.style.setProperty('--gy', `${event.clientY - rect.top}px`)
  }

  return (
    <article
      ref={cardRef}
      className={`founder-card${listing.sample ? ' is-sample' : ''}${compact ? ' is-compact' : ''}`}
      onPointerMove={onPointerMove}
    >
      <div className="founder-card-beam" aria-hidden="true" />
      <div className="founder-card-glare" aria-hidden="true" />

      <div className="founder-card-media">
        <img
          src={listing.image}
          alt={listing.imageAlt}
          width={listing.imageWidth}
          height={listing.imageHeight}
        />
        <span className="role-pill">{listing.badge}</span>
        <span className="lab-pill mono">
          {listing.unitCode} • {listing.labCode.replace('SANCTUARY ', '')}
        </span>
        {listing.live ? <span className="live-stream-pill">Live stream</span> : null}
      </div>

      <div className="founder-spotlight">
        <FounderPortrait founder={listing.founder} live={listing.live} sample={listing.sample} />
        <div className="founder-spotlight-copy">
          {listing.founder ? (
            <>
              <p className="founder-tag mono">{listing.founder.role}</p>
              <p className="founder-spotlight-name">
                {listing.founder.name}
                {listing.founder.verified ? <BadgeCheck size={16} aria-label="Verified" /> : null}
              </p>
              {listing.founder.handle ? <p className="mono muted">{listing.founder.handle}</p> : null}
            </>
          ) : (
            <>
              <p className="founder-tag mono">Network sample</p>
              <p className="founder-spotlight-name">Founder not listed</p>
              <p className="mono muted">Verified founder-database sample</p>
            </>
          )}
        </div>
        <div className="spv-deed">
          <p className="mono">SPV // DEED</p>
          <div className="founder-card-barcode" aria-hidden="true" />
          <p className="mono muted">WASLOST LLC</p>
        </div>
      </div>

      <div className="founder-card-copy">
        <h3>{listing.listingName}</h3>
        <p className="location-line">
          <MapPin size={14} aria-hidden="true" />
          <span>{listing.location}</span>
          <span className="muted">• {listing.setting}</span>
        </p>
        {listing.nodeStatus ? <p className="node-status mono">{listing.nodeStatus}</p> : null}
        <p className="prose">{listing.summary}</p>
        <ImageCreditLine listing={listing} />
      </div>

      <dl className="card-metrics">
        <div>
          <dt>Unit ID</dt>
          <dd className="mono">
            <NumberFlow value={listing.unitId} prefix="#" format={{ minimumIntegerDigits: 2 }} />
          </dd>
        </div>
        <div>
          <dt>Pipeline</dt>
          <dd className="mono">
            <NumberFlow value={listing.pipeline} suffix="+" />
          </dd>
        </div>
        <div>
          <dt>SPV status</dt>
          <dd className="mono accent-status">{listing.spvStatus}</dd>
        </div>
      </dl>

      <div className="founder-card-actions">
        {detailViews.map((view) => {
          const Icon = viewMeta[view].icon
          return (
            <button
              key={view}
              type="button"
              className={`card-action${view === 'raise' ? ' raise-shimmer' : ''}`}
              onClick={() => onOpenView(listing, view)}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{viewMeta[view].label}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          )
        })}
      </div>
    </article>
  )
}
