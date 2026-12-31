import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { detailViews, propertyPath, type DetailView, type Listing } from '../listings'
import { CommunityChannelNote, ImageCreditLine, ReservedCentresStrip } from './ListingNotes'
import { RaisePanel } from './RaisePanel'

const tabLabels: Record<DetailView, string> = {
  mission: 'Mission Statement',
  thesis: 'Thesis',
  community: 'Community',
  raise: 'Raise',
}

type DetailDrawerProps = {
  listing: Listing | null
  view: DetailView | null
  onClose: () => void
}

export function DetailDrawer({ listing, view, onClose }: DetailDrawerProps) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduced = usePrefersReducedMotion()
  const [tabOverride, setTabOverride] = useState<DetailView | null>(null)
  const currentView = tabOverride ?? view
  const open = Boolean(listing && currentView)
  const content = listing && currentView ? listing.views[currentView] : null

  useEffect(() => {
    if (!open) return
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && listing && currentView && content ? (
        <motion.div
          className="drawer-root"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
        >
          <button type="button" className="drawer-backdrop" aria-label="Close preview" onClick={onClose} />
          <motion.aside
            className="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={reduced ? false : { x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reduced ? undefined : { x: 24, opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="drawer-head">
              <div>
                <p className="mono muted">
                  {listing.unitCode} · {listing.labCode}
                </p>
                <h2 id={titleId}>
                  {listing.shortName}
                  {listing.founder ? ` — ${listing.founder.name}` : ''}
                </h2>
              </div>
              <button ref={closeRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close dialog">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </button>
            </div>
            <div className="detail-tabs" role="tablist" aria-label="Listing views">
              {detailViews.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  className={`detail-tab${item === currentView ? ' is-active' : ''}`}
                  aria-selected={item === currentView}
                  onClick={() => setTabOverride(item)}
                >
                  {tabLabels[item]}
                </button>
              ))}
            </div>
            <p className="mono muted">{listing.labCode}</p>
            <h3 className="drawer-view-title">{content.title}</h3>
            <p className="prose">{content.lead}</p>
            {content.body.map((paragraph) => (
              <p className="prose" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <ImageCreditLine listing={listing} />
            {currentView === 'community' ? (
              <>
                <ReservedCentresStrip listing={listing} />
                <CommunityChannelNote listing={listing} />
              </>
            ) : null}
            {currentView === 'raise' ? (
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
            <Link className="btn btn-secondary" to={propertyPath(listing.slug, currentView)} onClick={onClose}>
              Open full {tabLabels[currentView]} page
            </Link>
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
