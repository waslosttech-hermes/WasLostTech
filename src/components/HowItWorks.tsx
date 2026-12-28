import { howItWorks } from '../data'

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works" aria-labelledby="how-title">
      <div className="wrap">
        <p className="section-kicker">How WASLOST works</p>
        <h2 className="section-title" id="how-title">
          From token launch to the network
        </h2>
        <p className="prose" style={{ marginTop: '1.1rem' }}>
          The path follows the WLSN model: a token launch funds the seed and the sanctuary build,
          holders receive dividends, and 300+ sites onboard to the network.
        </p>

        <div className="sequence">
          {howItWorks.map((step) => (
            <article className="sequence-step" key={step.title}>
              <h3>{step.title}</h3>
              <p className="prose">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
