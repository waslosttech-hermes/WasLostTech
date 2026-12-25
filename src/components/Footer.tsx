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
              Destination layer for real-world assets. More than somewhere to go. Something to be
              part of.
            </p>
          </div>
          <nav className="footer-nav" aria-label="Footer">
            <a href="#properties">Properties</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#owners">For Owners</a>
            <a href="#calculator">Share economics</a>
          </nav>
          <div className="footer-nav">
            <a href="#white-paper">White Paper v1.0</a>
            <button type="button" onClick={onOpenPaper}>
              Open White Paper reader
            </button>
            <p className="muted">Shares, not just stays</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>WASLOST</span>
          <span>SPV per property, USD-First Escrow</span>
        </div>
      </div>
    </footer>
  )
}
