import { seedPlan, seedUseOfFunds } from '../data'

export function SeedPlan() {
  return (
    <section className="section" id="plan" aria-labelledby="plan-title">
      <div className="wrap">
        <h2 className="section-title" id="plan-title">
          90 days. $100,000. One deed.
        </h2>
        <p className="prose" style={{ marginTop: '1.1rem' }}>
          The $100,000 seed is a proof round, sized to complete one full cycle of the flywheel:
          secure a property, launch the marketplace, and launch the token.
        </p>

        <ol className="plan-grid">
          {seedPlan.map((phase) => (
            <li key={phase.window}>
              <p className="mono plan-window">{phase.window}</p>
              <h3>{phase.title}</h3>
              <ul>
                {phase.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="plan-deliverable">{phase.deliverable}</p>
            </li>
          ))}
        </ol>

        <div className="token-block">
          <h3>Seed use of funds</h3>
          <dl className="funds-list">
            {seedUseOfFunds.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd className="mono">{row.amount}</dd>
              </div>
            ))}
            <div className="funds-total">
              <dt>Total seed</dt>
              <dd className="mono">$100,000</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
