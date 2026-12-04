import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { PlayButton, spring } from './bits'

const NAV = [
  { to: '/features', label: 'Features' },
  { to: '/plus', label: 'Plus' },
  { to: '/support', label: 'Support' },
]

function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Atomic Fitness home">
      <img src="/media/brand/emblem_on_dark.webp" alt="" width={44} height={35} />
      <span>Atomic Fitness</span>
    </Link>
  )
}

export function Header() {
  const { scrollY } = useScroll()
  const [raised, setRaised] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useMotionValueEvent(scrollY, 'change', (y) => setRaised(y > 8))
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className={`header${raised || open ? ' is-raised' : ''}`}>
      <div className="header-row wrap">
        <Logo />
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className="nav-link">
              {({ isActive }) => (
                <>
                  {isActive && <motion.span layoutId="nav-pill" className="nav-pill" transition={spring} />}
                  <span className="nav-text">{n.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="header-cta">
          <PlayButton>Get the app</PlayButton>
        </div>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <motion.span animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} transition={spring} />
          <motion.span animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} transition={spring} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="mobile-menu wrap"
            aria-label="Main"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={spring}
          >
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} className="mobile-link">
                {n.label}
              </NavLink>
            ))}
            <PlayButton />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p className="muted small">Workout plans, a 3D coach for every lift, and food tracking with real photos.</p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to}>
              {n.label}
            </Link>
          ))}
          {/* Static pages served by Firebase Hosting; plain links so the router never catches them. */}
          <a href="/privacy">Privacy policy</a>
          <a href="/delete-account">Delete your account</a>
        </nav>
      </div>
      <div className="wrap footer-base muted small">
        <span>© {new Date().getFullYear()} Atomic Fitness</span>
        <span>Google Play is a trademark of Google LLC.</span>
      </div>
    </footer>
  )
}
