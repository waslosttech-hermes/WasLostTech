import { whitePaper } from '../data'

type WhitePaperProps = {
  onOpenReader: () => void
}

export function WhitePaper({ onOpenReader }: WhitePaperProps) {
  return (
    <section className="section" id="white-paper" aria-labelledby="paper-title">
      <div className="wrap paper-layout">
        <div className="paper-intro">
          <p className="section-kicker">White Paper v1.0</p>
          <h2 className="section-title" id="paper-title">
            The destination layer for real&#8209;world assets
          </h2>
          <p className="prose">
            The current paper sets out the problem, the WLSN bridge, the flagship framework, and
            how the WASLOST network replicates that model.
          </p>
          <div>
            <button type="button" className="btn btn-secondary" onClick={onOpenReader}>
              Open the full White Paper
            </button>
          </div>
        </div>

        <div className="paper-chapters">
          <article>
            <h3>The problem</h3>
            <p className="prose">{whitePaper.problem}</p>
          </article>
          <article>
            <h3>The bridge</h3>
            <p className="prose">{whitePaper.bridge}</p>
          </article>
          <article>
            <h3>WLSN framework</h3>
            <dl className="econ-list">
              {whitePaper.economics.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd className="mono">{row.value}</dd>
                </div>
              ))}
            </dl>
          </article>
          <article>
            <h3>WLSN Model and Network Framework</h3>
            <ul className="legal-list prose">
              {whitePaper.framework.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

export function WhitePaperReader() {
  return (
    <div className="paper-chapters paper-reader">
      <p className="prose">
        White Paper v1.0. WLSN: Nicoya is the flagship blueprint for the WASLOST network.
      </p>
      <article>
        <h3>The problem</h3>
        <p className="prose">{whitePaper.problem}</p>
      </article>
      <article>
        <h3>The bridge</h3>
        <p className="prose">{whitePaper.bridge}</p>
      </article>
      <article>
        <h3>WLSN framework</h3>
        <dl className="econ-list">
          {whitePaper.economics.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd className="mono">{row.value}</dd>
            </div>
          ))}
        </dl>
      </article>
      <article>
        <h3>WLSN Model and Network Framework</h3>
        <ul className="legal-list prose">
          {whitePaper.framework.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
    </div>
  )
}
