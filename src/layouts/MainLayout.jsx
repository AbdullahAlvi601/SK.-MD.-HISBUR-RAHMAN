import { useEffect, useLayoutEffect, useRef } from 'react'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion'
import { Code2 } from 'lucide-react'
import { Link, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import { useTheme } from '../hooks/useTheme.js'
import { portfolio } from '../data/portfolio.js'
import { useVerifiedResume } from '../hooks/useVerifiedResume.js'
import { getLinkedInUrl, getPublicEmail, getPublicPhone } from '../utils/portfolioLinks.js'
import './main-layout.css'
import '../styles/portfolio-pages.css'

export default function MainLayout() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const { pathname, hash } = location
  const navigationType = useNavigationType()
  const reduceMotion = useReducedMotion()
  const previousLocation = useRef(null)
  const scrollPositions = useRef(new Map())
  const resume = useVerifiedResume()
  const linkedIn = getLinkedInUrl(portfolio.links.linkedin)
  const email = getPublicEmail(portfolio.contact.email)
  const phone = getPublicPhone(portfolio.contact.phone)

  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = previous }
  }, [])

  useLayoutEffect(() => {
    const previous = previousLocation.current
    if (previous && previous.key !== location.key) {
      scrollPositions.current.set(previous.key, { x: window.scrollX, y: window.scrollY })
    }
    previousLocation.current = location
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const restorePosition = navigationType === 'POP' ? scrollPositions.current.get(location.key) : null
    let anchor = hash.slice(1)
    try { anchor = decodeURIComponent(anchor) } catch { /* Use the literal fragment. */ }
    const main = document.getElementById('main-content')
    let frame
    const observer = new MutationObserver(scheduleRestore)
    function scheduleRestore() {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const route = main?.querySelector('[data-route-path]')
        if (route?.dataset.routePath !== pathname || !route.querySelector('[data-route-ready]')) return
        observer.disconnect()
        const target = anchor && document.getElementById(anchor)
        if (restorePosition) {
          window.scrollTo({ left: restorePosition.x, top: restorePosition.y, behavior: 'instant' })
        } else if (target) {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'instant' : 'smooth' })
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        }
        if ((previous && previous.key !== location.key) || target) main.focus({ preventScroll: true })
      })
    }
    if (main) observer.observe(main, { childList: true, subtree: true })
    scheduleRestore()
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [hash, location, navigationType, pathname])

  return (
    <div className="site-shell">
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content" className="main-content" tabIndex="-1">
        <AnimatePresence initial={false} mode="wait">
          <Motion.div
            key={pathname}
            data-route-path={pathname}
            className="route-transition"
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </Motion.div>
        </AnimatePresence>
      </main>
      <footer className="site-footer">
        <div className="footer-owner">
          <Link className="footer-brand" to="/" aria-label={`${portfolio.name}, home`}>HR<svg viewBox="0 0 22 30" aria-hidden="true"><path d="M13 1 3 16h7l-1 13 10-17h-7z" /></svg></Link>
          <span className="footer-copyright">© {new Date().getFullYear()}</span>
        </div>
        <nav className="footer-nav" aria-label="Additional pages">
          <Link to="/about">About Me</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/research">Research</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/about#education">Education</Link>
          <Link to="/about#experience">Experience</Link>
          <Link to="/#engineering-lab">Engineering Lab</Link>
          {resume.available && <Link to="/resume">Resume</Link>}
          {email && <a href={`mailto:${email}`}>Email</a>}
          {phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>Call</a>}
          {linkedIn && <a href={linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
        </nav>
        <div className="footer-credit">
          <span className="footer-credit-label">Designed &amp; developed by</span>
          <span className="footer-developer"><Code2 aria-hidden="true" size={17} strokeWidth={1.8} />Abu Shalah Abdullah Alvi</span>
        </div>
      </footer>
    </div>
  )
}
