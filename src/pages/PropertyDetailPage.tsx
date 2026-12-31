import { Link, Navigate, useParams } from 'react-router-dom'
import { CommunityChannelNote, ImageCreditLine, ReservedCentresStrip } from '../components/ListingNotes'
import { RaisePanel } from '../components/RaisePanel'
import {
  detailViews,
  isDetailView,
  isPropertySlug,
  listingBySlug,
  propertyPath,
} from '../listings'

export function PropertyDetailPage() {
  const { slug, view } = useParams()

  if (!isPropertySlug(slug) || !isDetailView(view)) {
    return <Navigate to="/" replace />
  }

  const listing = listingBySlug[slug]
  const content = listing.views[view]

  return (
    <article className="detail-page wrap">
      <p className="mono muted">
        {listing.unitCode} · {listing.labCode}
      </p>
      <p className="property-badge">{listing.badge}</p>
      <h1 className="section-title">{listing.listingName}</h1>
      <p className="mono muted">
        {listing.shortName} · {listing.location}
      </p>
      {listing.nodeStatus ? <p className="node-status mono">{listing.nodeStatus}</p> : null}
      {listing.founder ? (
        <p className="prose">
          {listing.founder.name} · {listing.founder.role}
        </p>
      ) : null}
      <nav className="detail-tabs" aria-label="Listing views">
        {detailViews.map((item) => (
          <Link
            key={item}
            to={propertyPath(listing.slug, item)}
            className={`detail-tab${item === view ? ' is-active' : ''}`}
            aria-current={item === view ? 'page' : undefined}
          >
            {item === 'mission' ? 'Mission Statement' : listing.views[item].kicker}
          </Link>
        ))}
      </nav>
      <div className="detail-hero">
        <img
          src={listing.image}
          alt={listing.imageAlt}
          width={listing.imageWidth}
          height={listing.imageHeight}
        />
      </div>
      <ImageCreditLine listing={listing} />
      <h2>{content.title}</h2>
      <p className="prose">{content.lead}</p>
      {content.body.map((paragraph) => (
        <p className="prose" key={paragraph}>
          {paragraph}
        </p>
      ))}
      {view === 'community' ? (
        <>
          <ReservedCentresStrip listing={listing} />
          <CommunityChannelNote listing={listing} />
        </>
      ) : null}
      {view === 'raise' ? (
        <RaisePanel listing={listing} />
      ) : (
        <>
          <ul className="legal-list">
            {content.bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <dl className="metric-row">
            {content.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="stat-label">{metric.label}</div>
                <div className="stat-value">{metric.value}</div>
              </div>
            ))}
          </dl>
        </>
      )}
      {listing.href ? (
        <p>
          <a className="text-link property-link" href={listing.href} target="_blank" rel="noreferrer">
            {listing.hrefLabel}
          </a>
        </p>
      ) : null}
      <p>
        <Link className="text-link" to="/#properties">
          Back to the Sovereignty Network
        </Link>
      </p>
    </article>
  )
}
