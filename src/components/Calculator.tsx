import { wlsnLifecycle } from '../data'

export function Calculator() {
  return (
    <section className="section" id="wlsn-model" aria-labelledby="wlsn-model-title">
      <div className="wrap">
        <div className="wlsn-intro">
          <p className="section-kicker">WLSN Model</p>
          <h2 className="section-title" id="wlsn-model-title">
            Model and network architecture
          </h2>
          <p className="prose">
            WLSN: Nicoya is the flagship blueprint. The lifecycle is architectural: a token launch
            funds seed capital, the sanctuary is built, holders receive dividends, and the WASLOST
            network replicates the framework across 300+ onboarding sites.
          </p>
        </div>

        <ol className="wlsn-lifecycle">
          {wlsnLifecycle.map((stage) => (
            <li className="wlsn-stage" key={stage.step}>
              <p className="mono wlsn-step">{stage.step}</p>
              <h3>{stage.title}</h3>
              <p className="prose">{stage.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
