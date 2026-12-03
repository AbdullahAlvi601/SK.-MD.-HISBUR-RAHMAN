import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { FileText, Menu, X } from 'lucide-react'
import { pages } from '../data/navigation.js'
import ThemeToggle from './ThemeToggle.jsx'
import { portfolio } from '../data/portfolio.js'
import ResumeModal from './ResumeModal.jsx'
import './site-header.css'

const primaryPaths = ['/', '/about', '/skills', '/projects', '/research', '/contact']

function NavigationLink({ page, onClick }) {
  return (
    <NavLink
      to={page.path}
      end={page.path === '/'}
      onClick={onClick}
      className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
    >
      {page.label}
    </NavLink>
  )
}

export default function SiteHeader({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const location = useLocation()
  const { state } = location
  const navigate = useNavigate()
  const primaryLinks = pages.filter(({ path }) => primaryPaths.includes(path))
  const closeMenu = () => {
    setMenuOpen(false)
    if (window.matchMedia('(max-width: 820px)').matches) menuButtonRef.current?.focus()
  }

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [menuOpen])

  const isResumeOpen = resumeOpen || Boolean(state?.openResume)
  const closeResume = useCallback(() => {
    setResumeOpen(false)
    if (state?.openResume) navigate(location.pathname, { replace: true, state: null })
  }, [location.pathname, navigate, state?.openResume])

  return (
    <>
    <header ref={headerRef} className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label={`${portfolio.name}, home`} onClick={closeMenu}>
          <span>HR</span>
          <svg viewBox="0 0 22 30" aria-hidden="true"><path d="M13 1 3 16h7l-1 13 10-17h-7z" /></svg>
        </Link>

        <nav className="primary-nav" aria-label="Primary navigation">
          {primaryLinks.map((page) => <NavigationLink key={page.path} page={page} />)}
        </nav>

        <div className="header-actions">
          <button className="header-resume-button" type="button" onClick={() => setResumeOpen(true)}><FileText aria-hidden="true" size={16} /><span>Resume</span></button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={menuButtonRef}
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav id="mobile-navigation" className={`mobile-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        {primaryLinks.map((page) => <NavigationLink key={page.path} page={page} onClick={closeMenu} />)}
      </nav>
    </header>
    <ResumeModal open={isResumeOpen} onClose={closeResume} />
    </>
  )
}
