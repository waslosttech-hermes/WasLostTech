import { properties, type PropertyId } from '../data'

type HeroProps = {
  activeId: PropertyId
  onSelect: (id: PropertyId) => void
}

export function Hero({ activeId, onSelect }: HeroProps) {
  const active = properties[activeId]

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-media" aria-hidden="true">
        {(Object.values(properties) as Array<(typeof properties)[PropertyId]>).map((property) => (
          <div
            key={property.id}
            className="hero-photo"
            data-active={property.id === activeId}
          >
            <img src={property.image} alt="" />
          </div>
        ))}
        <div className="hero-scrim" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <h1 id="hero-title">
            Find your escape.
            <br />
            Own a part of it.
          </h1>
          <p className="hero-lead">
            Connect with secluded, off-grid escapes. WasLost brings together people seeking a
            different way to live and properties seeking a new way to fund themselves through
            shares, not just stays.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#calculator">
              Explore properties
            </a>
            <a className="btn btn-secondary" href="#owners">
              Fund your property
            </a>
          </div>
          <p className="hero-note">More than somewhere to go. Something to be part of.</p>
        </div>

        <aside className="showcase" aria-label="Featured sanctuary">
          <div className="showcase-visual">
            <img src={active.image} alt={active.imageAlt} />
            <div className="showcase-caption">
              <h2>{active.name}</h2>
              <div className="showcase-meta">
                <span>{active.location}</span>
                <span className="mono">{active.coords}</span>
              </div>
            </div>
          </div>

          <div className="showcase-stats">
            <div>
              <div className="stat-label">Target raise</div>
              <div className="stat-value">{active.raise}</div>
            </div>
            <div>
              <div className="stat-label">Funded</div>
              <div className="stat-value">{active.fundedLabel}</div>
            </div>
            <div>
              <div className="stat-label">Est. net yield</div>
              <div className="stat-value accent">{active.yieldLabel}</div>
            </div>
          </div>

          <div className="switcher" role="group" aria-label="Switch featured sanctuary">
            <button
              type="button"
              className="property-switch"
              aria-pressed={activeId === 'alpine'}
              onClick={() => onSelect('alpine')}
            >
              Alpine Meadow Cluster
            </button>
            <button
              type="button"
              className="property-switch"
              aria-pressed={activeId === 'cliff'}
              onClick={() => onSelect('cliff')}
            >
              North Atlantic Ocean Cliff
            </button>
          </div>
        </aside>
      </div>
    </section>
  )
}
