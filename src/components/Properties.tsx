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
          <p className="section-kicker">Sanctuaries</p>
          <h2 className="section-title" id="properties-title">
            Flagship, then the network
          </h2>
          <p className="prose">
            WLSN: Nicoya is the flagship sanctuary. A token launch funds the seed capital and
            finances the off-grid glass sanctuary build. Token holders receive dividends from the
            sanctuary. The rest of the WASLOST network builds on the WLSN model and framework.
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
              <p className="section-kicker">{property.badge}</p>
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
          <p className="section-kicker">Onboarding network</p>
          <h3>300+ off-grid sites are onboarding to the WASLOST network</h3>
          <p className="prose">
            The network scales on the WLSN model and framework. Landowners who want to list their
            space can join the onboarding pipeline.
          </p>
          <a className="btn btn-secondary" href="#owners">
            List Your Space
          </a>
        </div>

        <div className="structure-band">
          <div>
            <h3>WLSN Framework</h3>
            <p className="prose">
              A token launch funds the seed capital and finances the off-grid sanctuary build.
              Token holders receive dividends from the sanctuary. WLSN: Nicoya is the flagship
              blueprint.
            </p>
          </div>
          <div>
            <h3>Network replication</h3>
            <p className="prose">
              The rest of the WASLOST network builds on the WLSN model and framework, with 300+
              off-grid sites onboarding.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
