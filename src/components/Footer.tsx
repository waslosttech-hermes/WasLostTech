import { Wordmark } from './Wordmark'

type FooterProps = {
  onOpenPaper: () => void
}

export function Footer({ onOpenPaper }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <Wordmark className="brand-mark" />
            </div>
            <p className="prose" style={{ marginTop: '1rem' }}>
              Find exotic locales. Book them. Hold a piece of them. The destination layer for
              real-world assets.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <a href="/#properties">Properties</a>
            <a href="/feed">Network</a>
            <a href="/#how-it-works">How It Works</a>
            <a href="/#lost">$LOST</a>
            <a href="/#owners">List Your Space</a>
          </nav>
          <div className="footer-nav">
            <a href="/#white-paper">White Paper v1.0</a>
            <button type="button" onClick={onOpenPaper}>
              Open White Paper reader
            </button>
            <a href="/#waitlist">Early access</a>
            <a href="/#plan">90-day plan</a>
          </div>
        </div>

        <aside className="risk-disclosure" aria-labelledby="risk-title">
          <h2 id="risk-title">Pre-Launch Risk & Disclosure</h2>
          <p>
            WasLost is pre-launch. This site is not an offer or solicitation to buy any token or
            security. Token prices are volatile. Dividends depend on network income and are not
            guaranteed. Third-party statistics cited in the white paper are presented as published
            by those sources.
          </p>
        </aside>

        <div className="footer-bottom">
          <span>WASLOST</span>
          <span>Tokenized Paradise · November 2026</span>
        </div>
      </div>
    </footer>
  )
}
