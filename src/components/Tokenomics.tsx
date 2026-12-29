import { incomeSplit, stakeTiers, supplyAllocation, tokenSupply } from '../data'

export function Tokenomics() {
  return (
    <section className="section" id="lost" aria-labelledby="lost-title">
      <div className="wrap">
        <h2 className="section-title" id="lost-title">
          $LOST tokenomics
        </h2>
        <p className="prose" style={{ marginTop: '1.1rem' }}>
          $LOST is the ownership and access token of the WasLost network. It pays holders a share of
          network income, gives holders time on site, and routes value back into the platform.
          Total supply is fixed at <span className="mono">{tokenSupply.total}</span>.
        </p>

        <dl className="token-launch">
          <div>
            <dt>Seed Token Launch</dt>
            <dd className="mono">
              {tokenSupply.seedShare} · {tokenSupply.seedTokens}
            </dd>
          </div>
          <div>
            <dt>Launch price</dt>
            <dd className="mono">{tokenSupply.seedPrice}</dd>
          </div>
          <div>
            <dt>Seed raise</dt>
            <dd className="mono">{tokenSupply.seedRaise}</dd>
          </div>
          <div>
            <dt>Implied FDV</dt>
            <dd className="mono">{tokenSupply.fdv}</dd>
          </div>
        </dl>

        <div className="token-block">
          <h3>Quarterly income split</h3>
          <p className="prose">
            Network income flows from booking fees, Sanctuary NOI, and founder onboarding fees.
            Each quarter, that income is split as follows.
          </p>
          <ol className="split-grid">
            {incomeSplit.map((row) => (
              <li key={row.title}>
                <p className="mono split-share">{row.share}</p>
                <h4>{row.title}</h4>
                <p className="prose">{row.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="token-block">
          <h3>Stay Credits and staking tiers</h3>
          <p className="prose">
            Staked holders accrue Stay Credits each quarter, redeemable for nights at WasLost
            Sanctuaries and discounted stays across the booking marketplace.
          </p>
          <div className="tier-grid">
            {stakeTiers.map((tier) => (
              <article key={tier.name}>
                <p className="mono">{tier.stake}</p>
                <h4>{tier.name}</h4>
                <p className="prose">{tier.benefits}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="token-block">
          <h3>Supply allocation</h3>
          <div className="table-scroll">
            <table className="data-table">
              <caption className="sr-only">$LOST supply allocation</caption>
              <thead>
                <tr>
                  <th scope="col">Allocation</th>
                  <th scope="col">Share</th>
                  <th scope="col">Tokens</th>
                  <th scope="col">Terms</th>
                </tr>
              </thead>
              <tbody>
                {supplyAllocation.map((row) => (
                  <tr key={row.allocation}>
                    <th scope="row">{row.allocation}</th>
                    <td className="mono" data-label="Share">
                      {row.share}
                    </td>
                    <td className="mono" data-label="Tokens">
                      {row.tokens}
                    </td>
                    <td data-label="Terms">{row.terms}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
