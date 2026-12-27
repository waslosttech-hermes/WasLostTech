import { useEffect, useState } from 'react'
import { Wordmark } from './Wordmark'

const links = [
  { href: '#properties', label: 'Properties' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#owners', label: 'For Owners' },
  { href: '#white-paper', label: 'White Paper' },
]

type HeaderProps = {
  onConnect: () => void
}

export function Header({ onConnect }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const update = () => {
      const properties = document.getElementById('properties')
      if (!properties) {
        setSolid(window.scrollY > 8)
        return
      }
      const header = document.querySelector('.site-header')
      const headerHeight = header?.getBoundingClientRect().height ?? 72
      setSolid(properties.getBoundingClientRect().top <= headerHeight + 1)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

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
      <header className="site-header" data-solid={solid || menuOpen}>
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="WASLOST home">
            <Wordmark className="brand-mark" />
            <span className="brand-meta">Real-world assets</span>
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
