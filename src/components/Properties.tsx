import { propertyList } from '../data'

export function Properties() {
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
        </div>

        {propertyList.map((property, index) => (
          <article
            key={property.id}
            className={`property-feature${index === 1 ? ' reverse' : ''}`}
            style={{ marginTop: index === 0 ? 0 : '4.5rem' }}
          >
            <div className="property-photo">
              <img src={property.image} alt={property.imageAlt} />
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
