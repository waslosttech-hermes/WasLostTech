import { propertyList, type PropertyId } from '../data'

type PropertiesProps = {
  activeId: PropertyId
  onSelect: (id: PropertyId) => void
}

export function Properties({ activeId, onSelect }: PropertiesProps) {
  function selectProperty(id: PropertyId) {
    onSelect(id)
    document.getElementById(`property-${id}`)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    })
  }

  return (
    <section className="section" id="properties" aria-labelledby="properties-title">
      <div className="wrap">
        <div className="properties-intro">
          <h2 className="section-title" id="properties-title">
            Curated destination marketplace
          </h2>
          <p className="prose">
            Travelers find exotic locales here first. WLSN: Nicoya is the flagship Sanctuary on the
            Rainforest / Pacific Coast. Manitoulin Eco Park is a verified sample from the founder
            database. Behind both sits the onboarding pipeline: 300 founders ready to raise.
          </p>
          <div className="switcher" role="group" aria-label="Switch featured sanctuary">
            {propertyList.map((property) => (
              <button
                key={property.id}
                type="button"
                className="property-switch"
                aria-pressed={activeId === property.id}
                onClick={() => selectProperty(property.id)}
              >
                {property.name}
              </button>
            ))}
          </div>
        </div>

        {propertyList.map((property, index) => (
          <article
            key={property.id}
            id={`property-${property.id}`}
            className={`property-feature${index === 1 ? ' reverse' : ''}${
              activeId === property.id ? ' is-active' : ''
            }`}
            style={{ marginTop: index === 0 ? 0 : '4.5rem' }}
          >
            <div className="property-photo">
              <img
                src={property.image}
                alt={property.imageAlt}
                width={property.imageWidth}
                height={property.imageHeight}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
            <div className="property-copy">
              <p className="property-badge">{property.badge}</p>
              <h3>{property.name}</h3>
              {property.name.includes(property.location) ? null : (
                <p className="mono muted">{property.location}</p>
              )}
              <p className="prose">{property.description}</p>
              <div className="metric-row">
                {property.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="stat-label">{metric.label}</div>
                    <div className={`stat-value${metric.accent ? ' accent' : ''}`}>
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
              <p className="muted">{property.summary}</p>
              {property.href ? (
                <p>
                  <a
                    className="text-link property-link"
                    href={property.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {property.hrefLabel}
                  </a>
                </p>
              ) : null}
            </div>
          </article>
        ))}

        <div className="network-callout">
          <h3>300 founders ready to raise</h3>
          <p className="prose">
            The catalogue holds 1,000 off-grid projects and 500 active properties. 300 founders
            have expressed the need to raise capital and intend to do so through the platform.
            Landowners can list a space and join that onboarding class.
          </p>
          <a className="btn btn-secondary" href="#owners">
            List Your Space
          </a>
        </div>
      </div>
    </section>
  )
}
