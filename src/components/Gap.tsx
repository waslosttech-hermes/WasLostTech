import { databaseStats } from '../data'

export function Gap() {
  return (
    <section className="section gap-section" id="gap" aria-labelledby="gap-title">
      <div className="wrap">
        <h2 className="section-title" id="gap-title">
          Places people can belong to
        </h2>
        <p className="prose gap-lead">
          Most travel sites help you book a night. Most investment products talk only about return.
          WasLost is a network of intentional places. Each property is its own node, with its own
          offers, character, history, and participation terms, held to shared goals, rules, ethics,
          and standards. You can spend time, invest once that is legally available, promote or clip,
          or use shared physical and digital resources. The legal structure, blockchain choice, and
          smart contracts are being designed with counsel.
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
