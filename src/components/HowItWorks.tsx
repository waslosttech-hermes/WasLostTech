import { howItWorks } from '../data'

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works" aria-labelledby="how-title">
      <div className="wrap">
        <p className="section-kicker">How WASLOST works</p>
        <h2 className="section-title" id="how-title">
          From land to a legal claim
        </h2>
        <p className="prose" style={{ marginTop: '1.1rem' }}>
          The path is architectural: a sanctuary is papered, units are issued, and owners receive
          both rental distributions and booking access.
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
