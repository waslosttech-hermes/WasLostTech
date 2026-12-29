import { databaseStats } from '../data'

export function Gap() {
  return (
    <section className="section gap-section" id="gap" aria-labelledby="gap-title">
      <div className="wrap">
        <h2 className="section-title" id="gap-title">
          Nobody owns the destination layer
        </h2>
        <p className="prose gap-lead">
          Real estate is the largest asset class on earth, yet it represents under 2% of on-chain
          RWA value. Tokenized real-world assets now exceed{' '}
          <span className="mono">$39B+</span> in distributed on-chain value, with roughly{' '}
          <span className="mono">$360B</span> more in represented value waiting to move. The rails
          are being built for Treasuries and private credit. Nobody owns the destination layer.
        </p>

        <dl className="stat-strip">
          {databaseStats.map((stat) => (
            <div key={stat.label}>
              <dt className="stat-label">{stat.label}</dt>
              <dd className="stat-figure mono">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
