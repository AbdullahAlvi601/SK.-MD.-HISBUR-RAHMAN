import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import ExperienceTimeline from './ExperienceTimeline.jsx'
import CircuitSimulator from './CircuitSimulator.jsx'
import Oscilloscope from './Oscilloscope.jsx'
import OhmsLawCalculator from './OhmsLawCalculator.jsx'
import LinkedInMark from './LinkedInMark.jsx'
import VerifiedEmptyState from './VerifiedEmptyState.jsx'
import { portfolio } from '../data/portfolio.js'
import { getCareerRecords } from '../data/portfolioSelectors.js'
import { getLinkedInUrl, getPublicEmail, getPublicPhone } from '../utils/portfolioLinks.js'

gsap.registerPlugin(ScrollTrigger)

function HomeSection({ id, number, kicker, title, children, className = '' }) {
  return <section className={`home-overview-section ${className}`.trim()} id={id} aria-labelledby={`${id}-title`}>
    <div className="home-overview-inner">
      <header className="home-overview-heading"><span className="home-overview-number">{number}</span><div><p className="home-overview-kicker">{kicker}</p><h2 id={`${id}-title`}>{title}</h2></div><span className="home-heading-rule" aria-hidden="true" /></header>
      {children}
    </div>
  </section>
}

export function HomeCircuitDivider() {
  const dividerRef = useRef(null)

  useEffect(() => {
    const divider = dividerRef.current
    const track = divider?.querySelector('[data-divider-track]')
    if (!divider || !track) return undefined

    const setDocumentState = () => divider.classList.toggle('is-document-hidden', document.hidden)
    setDocumentState()
    document.addEventListener('visibilitychange', setDocumentState)
    const observer = new IntersectionObserver(([entry]) => divider.classList.toggle('is-active', entry.isIntersecting), { threshold: 0.15 })
    observer.observe(divider)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(track, { strokeDasharray: 'none', strokeDashoffset: 0 })
      return () => {
        document.removeEventListener('visibilitychange', setDocumentState)
        observer.disconnect()
      }
    }

    const pathLength = track.getTotalLength()
    const context = gsap.context(() => {
      gsap.set(track, { strokeDasharray: pathLength, strokeDashoffset: pathLength })
      gsap.to(track, {
        strokeDashoffset: 0,
        duration: 1.05,
        ease: 'power2.out',
        scrollTrigger: { trigger: divider, start: 'top 88%', once: true },
      })
    }, divider)

    return () => {
      context.revert()
      document.removeEventListener('visibilitychange', setDocumentState)
      observer.disconnect()
    }
  }, [])

  return <div ref={dividerRef} className="home-circuit-divider" aria-hidden="true"><svg viewBox="0 0 1200 42" preserveAspectRatio="none"><path className="home-divider-base" d="M0 21h440q16 0 16-16V6q0-15 16-15h272q16 0 16 16v14q0 16 16 16h424" /><path data-divider-track className="home-divider-track" d="M0 21h440q16 0 16-16V6q0-15 16-15h272q16 0 16 16v14q0 16 16 16h424" /><path className="home-divider-pulse" d="M0 21h440q16 0 16-16V6q0-15 16-15h272q16 0 16 16v14q0 16 16 16h424" /><circle cx="456" cy="6" r="4" /><circle cx="776" cy="21" r="4" /></svg></div>
}

function AboutOverview() {
  return <HomeSection id="home-about" number="02" kicker="Profile" title="About Me" className="home-about-overview">
    <div className="home-about-composition"><p className="home-about-discipline">{portfolio.discipline}</p>{portfolio.about.professionalSummary ? <p className="home-about-summary">{portfolio.about.professionalSummary}</p> : <p className="home-about-summary is-pending">A verified professional introduction will appear here when source information is available.</p>}<Link className="home-overview-link" to="/about">More About Me <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
  </HomeSection>
}

function EducationOverview() {
  const records = portfolio.education.slice(0, 3)
  return <HomeSection id="home-education" number="03" kicker="Academic path" title="Education">
    {records.length > 0 ? <ol className="home-education-list">{records.map((record, index) => <li key={record.id || `${record.qualification}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{record.qualification}</h3>{record.institution && <p>{record.institution}</p>}{(record.startDate || record.endDate) && <small>{[record.startDate, record.endDate].filter(Boolean).join(' · ')}</small>}</div></li>)}</ol> : <VerifiedEmptyState title="Academic records are not configured yet">Education entries will be summarized here when verified details are added.</VerifiedEmptyState>}
    <Link className="home-overview-link" to="/about#education">Explore education <ArrowUpRight size={17} aria-hidden="true" /></Link>
  </HomeSection>
}

function SkillsOverview() {
  const categories = portfolio.skills.slice(0, 3)
  const tools = portfolio.softwareTools.slice(0, 6).map((tool) => typeof tool === 'string' ? tool : tool.name).filter(Boolean)
  return <HomeSection id="home-skills" number="04" kicker="Technical index" title="Technical Skills" className="home-skills-overview">
    {categories.length > 0 ? <div className="home-skills-list">{categories.map((category, index) => <article key={category.id || `${category.name || category.category}-${index}`}><span>{String(index + 1).padStart(2, '0')}</span><h3>{category.name || category.category}</h3><p>{(category.skills || []).slice(0, 4).map((skill) => typeof skill === 'string' ? skill : skill.name).filter(Boolean).join(' · ')}</p></article>)}</div> : tools.length > 0 ? <p className="home-tool-list">{tools.join(' · ')}</p> : <VerifiedEmptyState title="Verified skills are not configured yet">Confirmed engineering categories will be summarized here.</VerifiedEmptyState>}
    <Link className="home-overview-link" to="/skills">View All Skills <ArrowUpRight size={17} aria-hidden="true" /></Link>
  </HomeSection>
}

function ResearchOverview() {
  const research = portfolio.research.filter((record) => record?.title && (record.slug || record.id)).slice(0, 3)
  return <HomeSection id="home-research" number="05" kicker="Undergraduate thesis" title="Research" className="home-research-overview">
    {research.length > 0 ? <div className="home-research-list">{research.map((record, index) => <Link to={`/research/${record.slug || record.id}`} key={record.id || record.slug || index} className="home-research-item"><span>{record.status || 'Research record'}</span><strong>{record.title}</strong>{record.tools?.length > 0 && <small>{record.tools.join(' · ')}</small>}<span className="home-research-action">Research details <ArrowUpRight size={16} aria-hidden="true" /></span></Link>)}</div> : <VerifiedEmptyState title="Research records are not available yet">The source CV has not been supplied, so no thesis, paper, author, or publication details are listed.</VerifiedEmptyState>}
    <Link className="home-overview-link" to="/research">View Research <ArrowUpRight size={17} aria-hidden="true" /></Link>
  </HomeSection>
}

function ExperienceOverview() {
  const records = getCareerRecords().slice(0, 2)
  const achievements = portfolio.achievements.slice(0, 3)
  return <HomeSection id="home-experience" number="06" kicker="Professional journey" title="Experience and Achievements" className="home-experience-overview">
    {records.length > 0 ? <ExperienceTimeline records={records} /> : <VerifiedEmptyState title="Career records are not configured yet">Verified employment, internship, and training highlights will appear here.</VerifiedEmptyState>}
    {achievements.length > 0 && <ul className="home-achievement-list">{achievements.map((item, index) => { const entry = typeof item === 'string' ? { name: item } : item; return <li key={entry.id || `${entry.name || entry.title}-${index}`}>{entry.name || entry.title}</li> })}</ul>}
    <Link className="home-overview-link" to="/about#experience">Explore professional background <ArrowUpRight size={17} aria-hidden="true" /></Link>
  </HomeSection>
}

function EngineeringLabOverview() {
  const [selected, setSelected] = useState(0)
  const tabs = useRef([])
  const modules = [
    { id: 'home-dc-circuit', title: 'DC Circuit', content: <CircuitSimulator /> },
    { id: 'home-oscilloscope', title: 'Oscilloscope', content: <Oscilloscope /> },
    { id: 'home-ohms-law', title: 'Ohm’s Law', content: <OhmsLawCalculator /> },
  ]
  const activateTab = (index) => { setSelected(index); tabs.current[index]?.focus() }
  return <HomeSection id="engineering-lab" number="07" kicker="Educational demonstrations" title="Interactive Engineering Lab" className="home-lab-overview">
    <p className="home-lab-disclaimer">Educational website demonstrations only. These simulations are not claims of project experience and are not real-hardware guidance.</p>
    <div className="home-lab-tabs" role="tablist" aria-label="Engineering Lab demonstrations" onKeyDown={(event) => { if (event.key === 'ArrowRight') { event.preventDefault(); activateTab((selected + 1) % modules.length) } if (event.key === 'ArrowLeft') { event.preventDefault(); activateTab((selected - 1 + modules.length) % modules.length) } }}>
      {modules.map((module, index) => <button key={module.id} ref={(element) => { tabs.current[index] = element }} id={`${module.id}-tab`} type="button" role="tab" aria-selected={selected === index} aria-controls={`${module.id}-panel`} tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)}>{String(index + 1).padStart(2, '0')} · {module.title}</button>)}
    </div>
    <div className="home-lab-panel" id={`${modules[selected].id}-panel`} role="tabpanel" aria-labelledby={`${modules[selected].id}-tab`}>{modules[selected].content}</div>
  </HomeSection>
}

function ContactOverview() {
  const email = getPublicEmail(portfolio.contact.email)
  const phone = getPublicPhone(portfolio.contact.phone)
  const linkedIn = getLinkedInUrl(portfolio.links.linkedin)
  return <HomeSection id="home-contact" number="08" kicker="Start a conversation" title="Contact" className="home-contact-overview">
    <div className="home-contact-details">{email && <a href={`mailto:${email}`} aria-label={`Email ${email}`}><Mail size={17} aria-hidden="true" />{email}</a>}{phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} aria-label={`Call ${phone}`}><Phone size={17} aria-hidden="true" />{phone}</a>}{linkedIn && <a href={linkedIn} target="_blank" rel="noopener noreferrer" aria-label="Open verified LinkedIn profile in a new tab"><LinkedInMark size={17} />LinkedIn</a>}{!email && !phone && !linkedIn && <p>Verified public contact information has not been provided yet.</p>}</div>
    <Link className="home-overview-link" to="/contact">Contact Me <ArrowUpRight size={17} aria-hidden="true" /></Link>
  </HomeSection>
}

export default function HomeOverviewSections() {
  return <div className="home-overview-journey"><AboutOverview /><HomeCircuitDivider /><EducationOverview /><HomeCircuitDivider /><SkillsOverview /><HomeCircuitDivider /><ResearchOverview /><HomeCircuitDivider /><ExperienceOverview /><HomeCircuitDivider /><EngineeringLabOverview /><HomeCircuitDivider /><ContactOverview /></div>
}
