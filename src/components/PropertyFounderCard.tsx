import { useRef, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { detailViews, propertyPath, type DetailView, type Listing } from '../listings'
import { FounderPortrait } from './FounderPortrait'

const viewLabels: Record<DetailView, string> = {
  mission: 'Mission',
  thesis: 'Thesis',
  community: 'Community',
  raise: 'Raise',
}

type PropertyFounderCardProps = {
  listing: Listing
  onOpenView: (listing: Listing, view: DetailView) => void
}

export function PropertyFounderCard({ listing, onOpenView }: PropertyFounderCardProps) {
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
      className={`founder-card${listing.sample ? ' is-sample' : ''}`}
      onPointerMove={onPointerMove}
    >
      <div className="founder-card-beam" aria-hidden="true" />
      <div className="founder-card-glare" aria-hidden="true" />
      <header className="founder-card-chrome">
        <span className="mono">{listing.unitCode}</span>
        <span className="mono">{listing.labCode}</span>
      </header>
      <div className="founder-card-media">
        <img
          src={listing.image}
          alt={listing.imageAlt}
          width={listing.imageWidth}
          height={listing.imageHeight}
        />
        <FounderPortrait founder={listing.founder} live={listing.live} sample={listing.sample} />
      </div>
      <div className="founder-card-barcode" aria-hidden="true" />
      <div className="founder-card-copy">
        <p className="property-badge">{listing.badge}</p>
        <h3>{listing.listingName}</h3>
        <p className="mono muted">{listing.shortName}</p>
        <p className="mono muted">{listing.location}</p>
        {listing.founder ? (
          <p className="founder-name">
            {listing.founder.name}
            <span className="muted"> · {listing.founder.role}</span>
          </p>
        ) : (
          <p className="founder-name muted">Founder not listed · network sample</p>
        )}
        <p className="prose">{listing.summary}</p>
        {listing.href ? (
          <a className="text-link property-link" href={listing.href} target="_blank" rel="noreferrer">
            {listing.hrefLabel}
          </a>
        ) : null}
      </div>
      <div className="founder-card-actions">
        {detailViews.map((view) =>
          view === 'raise' ? (
            <button
              key={view}
              type="button"
              className="btn btn-primary raise-shimmer"
              onClick={() => onOpenView(listing, view)}
            >
              Raise
            </button>
          ) : (
            <button
              key={view}
              type="button"
              className="btn btn-secondary"
              onClick={() => onOpenView(listing, view)}
            >
              {viewLabels[view]}
            </button>
          ),
        )}
      </div>
      <p className="founder-card-deeplink">
        <Link className="text-link" to={propertyPath(listing.slug, 'mission')}>
          Open full listing
        </Link>
      </p>
    </article>
  )
}
