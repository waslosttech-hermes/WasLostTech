import { tokenSupply } from '../data'
import type { Listing } from '../listings'

type RaisePanelProps = {
  listing: Listing
}

export function RaisePanel({ listing }: RaisePanelProps) {
  if (listing.raiseKind === 'introduction') {
    return (
      <div className="raise-panel">
        <p className="property-badge">Not open</p>
        <p className="prose">
          Not open. Private bridge by introduction only; no public offering.
        </p>
        <p className="raise-status mono">Status: introduction only · no amounts published</p>
        <p className="prose">
          This view is not an offer or solicitation to buy any token, security, or interest in the
          land.
        </p>
        <aside className="risk-disclosure" aria-labelledby={`raise-risk-${listing.slug}`}>
          <h2 id={`raise-risk-${listing.slug}`}>Pre-Launch Risk & Disclosure</h2>
          <p>
            WasLost is pre-launch. This site is not an offer or solicitation to buy any token or
            security. Token prices are volatile. Dividends depend on network income and are not
            guaranteed.
          </p>
        </aside>
        <a className="btn btn-primary raise-cta" href="/#waitlist">
          Request an introduction
        </a>
      </div>
    )
  }

  return (
    <div className="raise-panel">
      <p className="property-badge">Pre-launch / waitlist</p>
      <p className="prose">
        The seed round is the token launch. No committed amount or progress figure is published
        while WasLost is pre-launch.
      </p>
      <dl className="token-launch raise-metrics">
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
      <p className="raise-status mono">Status: pre-launch / waitlist</p>
      <p className="prose">
        This view is not an offer or solicitation to buy any token or security.
      </p>
      <aside className="risk-disclosure" aria-labelledby={`raise-risk-${listing.slug}`}>
        <h2 id={`raise-risk-${listing.slug}`}>Pre-Launch Risk & Disclosure</h2>
        <p>
          WasLost is pre-launch. This site is not an offer or solicitation to buy any token or
          security. Token prices are volatile. Dividends depend on network income and are not
          guaranteed.
        </p>
      </aside>
      <a className="btn btn-primary raise-cta" href="/#waitlist">
        Join the waitlist
      </a>
    </div>
  )
}
