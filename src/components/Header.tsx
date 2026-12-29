import { useEffect, useRef, useState } from 'react'
import { Wordmark } from './Wordmark'

const links = [
  { href: '#properties', label: 'Properties' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#lost', label: '$LOST' },
  { href: '#owners', label: 'Owners' },
  { href: '#white-paper', label: 'White Paper' },
]

type HeaderProps = {
  onConnect: () => void
}

export function Header({ onConnect }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const header = headerRef.current
    if (!header) return

    const applySolid = (next: boolean) => {
      header.dataset.solid = next || menuOpen ? 'true' : 'false'
    }

    let lastSolid: boolean | null = null
    let solidAt = 8
    const cacheMetrics = () => {
      const headerHeight = header.offsetHeight || 72
      const gap = document.getElementById('gap')
      solidAt = gap
        ? gap.getBoundingClientRect().top + window.scrollY - headerHeight - 16
        : 8
    }
    const update = () => {
      const next = window.scrollY >= solidAt
      if (next === lastSolid && !menuOpen) return
      lastSolid = next
      applySolid(next)
    }
    const onResize = () => {
      cacheMetrics()
      lastSolid = null
      update()
    }

    cacheMetrics()
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('load', onResize)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onResize)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" ref={headerRef} data-solid={menuOpen ? 'true' : 'false'}>
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="WASLOST home">
            <Wordmark className="brand-mark" />
            <span className="brand-meta">Tokenized Paradise</span>
          </a>

          <nav className="nav" aria-label="Primary">
            {links.map((link) => (
              <a key={link.href} className="nav-link" href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button type="button" className="btn btn-primary" onClick={onConnect}>
              Connect
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-nav"
        className="mobile-nav"
        data-open={menuOpen}
        aria-label="Mobile"
        inert={!menuOpen}
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <button
          type="button"
          onClick={() => {
            closeMenu()
            onConnect()
          }}
        >
          Connect
        </button>
      </nav>
    </>
  )
}
