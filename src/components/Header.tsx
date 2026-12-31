import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Wordmark } from './Wordmark'

const links = [
  { href: '/#properties', label: 'Properties' },
  { href: '/feed', label: 'Network', route: true },
  { href: '/#how-it-works', label: 'How It Works' },
  { href: '/#lost', label: '$LOST' },
  { href: '/#owners', label: 'Owners' },
  { href: '/#white-paper', label: 'White Paper' },
]

type HeaderProps = {
  onConnect: () => void
  solidAlways?: boolean
}

export function Header({ onConnect, solidAlways = false }: HeaderProps) {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [solid, setSolid] = useState(solidAlways)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (solidAlways) return

    const header = headerRef.current
    if (!header) return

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
      if (next === lastSolid) return
      lastSolid = next
      setSolid(next)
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
  }, [solidAlways, location.pathname])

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
      <header
        className="site-header"
        ref={headerRef}
        data-solid={solidAlways || solid || menuOpen ? 'true' : 'false'}
      >
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="WASLOST home">
            <Wordmark className="brand-mark" />
            <span className="brand-meta">Tokenized Paradise</span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {links.map((link) =>
              link.route ? (
                <Link key={link.href} className="nav-link" to={link.href}>
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} className="nav-link" href={link.href}>
                  {link.label}
                </a>
              ),
            )}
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
        {links.map((link) =>
          link.route ? (
            <Link key={link.href} to={link.href} onClick={closeMenu}>
              {link.label}
            </Link>
          ) : (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ),
        )}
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
