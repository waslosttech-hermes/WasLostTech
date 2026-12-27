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
            Two places, held as shares
          </h2>
          <p className="prose">
            Each sanctuary is financed as its own vehicle. Seekers can take a $100 unit, receive
            quarterly rental distributions, and keep priority access for personal stays.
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
                width={2400}
                height={1920}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="property-copy">
              <p className="section-kicker">{property.location}</p>
              <h3>{property.name}</h3>
              <p className="mono muted">{property.coords}</p>
              <p className="prose">{property.description}</p>
              <div className="metric-row">
                <div>
                  <div className="stat-label">Target raise</div>
                  <div className="stat-value">{property.raise}</div>
                </div>
                <div>
                  <div className="stat-label">Funded</div>
                  <div className="stat-value">{property.fundedLabel}</div>
                </div>
                <div>
                  <div className="stat-label">Est. net yield</div>
                  <div className="stat-value accent">{property.yieldLabel}</div>
                </div>
              </div>
              <p className="muted">
                {property.sharePriceLabel}, {property.unitsLabel}. {property.summary}
              </p>
            </div>
          </article>
        ))}

        <div className="structure-band">
          <div>
            <h3>SPV per property</h3>
            <p className="prose">
              Each sanctuary is papered into a dedicated Special Purpose Vehicle. Claims stay with
              that property. There are no cross-property claims.
            </p>
          </div>
          <div>
            <h3>USD-First Escrow</h3>
            <p className="prose">
              Primary settlement is USD-first through escrow. Class A SPV units represent a legal
              claim to property revenue.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
