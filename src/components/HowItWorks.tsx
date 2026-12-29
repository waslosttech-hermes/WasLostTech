import { flywheel } from '../data'

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works" aria-labelledby="how-title">
      <div className="wrap">
        <h2 className="section-title" id="how-title">
          Discover · Book · Own
        </h2>
        <p className="prose" style={{ marginTop: '1.1rem' }}>
          WasLost operates in three integrated layers. Discovery attracts travelers. Booking
          generates revenue and demand data. Ownership converts guests into stakeholders. The
          flywheel turns.
        </p>

        <ol className="flywheel">
          {flywheel.map((layer) => (
            <li className="flywheel-step" key={layer.step}>
              <p className="mono flywheel-index">{layer.step}</p>
              <h3>{layer.title}</h3>
              <p className="prose">{layer.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
