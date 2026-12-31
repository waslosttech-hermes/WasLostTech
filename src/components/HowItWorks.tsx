import { flywheel } from '../data'

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works" aria-labelledby="how-title">
      <div className="wrap">
        <h2 className="section-title" id="how-title">
          Ways to take part
        </h2>
        <p className="prose" style={{ marginTop: '1.1rem' }}>
          There is more than one way in. Spend time at a node. Invest once that is legally
          available. Promote or clip a place. Or use shared physical and digital resources. One
          network token is meant to open access across nodes, and each node decides what holders
          receive there. Value created at one node is partly redistributed to help seed new nodes.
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
