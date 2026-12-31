import { useState } from 'react'
import { listings, type DetailView, type Listing } from '../listings'
import { DetailDrawer } from './DetailDrawer'
import { PropertyFounderCard } from './PropertyFounderCard'

export function Properties() {
  const [preview, setPreview] = useState<{ listing: Listing; view: DetailView } | null>(null)

  return (
    <section className="section" id="properties" aria-labelledby="properties-title">
      <div className="wrap">
        <div className="properties-intro">
          <h2 className="section-title" id="properties-title">
            WasLost Sovereignty Network
          </h2>
          <p className="prose">
            Travelers find exotic locales here first. WLSN: Nicoya is the flagship Sanctuary on the
            Rainforest / Pacific Coast. Manitoulin Eco Park is a verified sample from the founder
            database. Behind both sits the onboarding pipeline: 300 founders ready to raise.
          </p>
        </div>

        <div className="founder-card-grid">
          {listings.map((listing) => (
            <PropertyFounderCard
              key={listing.slug}
              listing={listing}
              onOpenView={(nextListing, view) => setPreview({ listing: nextListing, view })}
            />
          ))}
        </div>

        <div className="network-callout">
          <h3>300 founders ready to raise</h3>
          <p className="prose">
            The catalogue holds 1,000 off-grid projects and 500 active properties. 300 founders
            have expressed the need to raise capital and intend to do so through the platform.
            Landowners can list a space and join that onboarding class.
          </p>
          <a className="btn btn-secondary" href="#owners">
            Get Found
          </a>
        </div>
      </div>
      <DetailDrawer
        key={preview ? `${preview.listing.slug}-${preview.view}` : 'closed'}
        listing={preview?.listing ?? null}
        view={preview?.view ?? null}
        onClose={() => setPreview(null)}
      />
    </section>
  )
}
