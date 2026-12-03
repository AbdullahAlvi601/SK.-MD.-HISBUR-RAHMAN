import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import ExperienceTimeline from '../components/ExperienceTimeline.jsx'
import CertificateGallery from '../components/CertificateGallery.jsx'
import VerifiedEmptyState from '../components/VerifiedEmptyState.jsx'
import { portfolio } from '../data/portfolio.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import './phase-five.css'

function normalizeCareerRecords() {
  return [
    ...portfolio.experience.map((record) => ({ ...record, recordType: record.type || 'Experience' })),
    ...portfolio.internships.map((record) => ({ ...record, recordType: record.type || 'Internship' })),
    ...portfolio.industrialTraining.map((record) => ({ ...record, recordType: record.type || 'Industrial training' })),
  ]
}

function AchievementList({ items }) {
  if (!items.length) return null
  return <div className="achievement-grid">{items.map((item, index) => {
    const achievement = typeof item === 'string' ? { name: item } : item
    return <article className="achievement-card" key={achievement.id || `${achievement.name}-${index}`}><span className="achievement-index">{String(index + 1).padStart(2, '0')}</span><div><p className="career-type">{achievement.type || 'Achievement'}</p><h3>{achievement.name || achievement.title}</h3>{achievement.issuer && <p>{achievement.issuer}</p>}{achievement.date && <p className="career-dates">{achievement.date}</p>}{achievement.details && <p>{achievement.details}</p>}</div></article>
  })}</div>
}

export default function ExperiencePage() {
  usePageMeta('Experience & Achievements', `Verified professional experience and achievements for ${portfolio.name}.`)
  const records = normalizeCareerRecords()
  const achievements = portfolio.achievements
  const certificates = portfolio.certificates
  const hasContent = records.some((record) => record.position || record.role || record.title || record.organization || record.company)
    || achievements.some((item) => typeof item === 'string' || item.name || item.title)
    || certificates.some((certificate) => certificate.name)
  return <div className="portfolio-page phase-five-page experience-page"><div className="page-width">
    <PageHeading eyebrow="Professional journey" title="Experience & achievements">A record of professional roles, training, and recognized work. Only verified details are included.</PageHeading>
    {records.some((record) => record.position || record.role || record.title || record.organization || record.company) && <section className="experience-section" aria-labelledby="career-history-title"><div className="experience-section-heading"><p className="phase-five-kicker">01 · Career path</p><h2 id="career-history-title">Career history</h2></div><ExperienceTimeline records={records.filter((record) => record.position || record.role || record.title || record.organization || record.company)} /></section>}
    {achievements.some((item) => typeof item === 'string' || item.name || item.title) && <section className="experience-section" aria-labelledby="achievements-title"><div className="experience-section-heading"><p className="phase-five-kicker">02 · Recognition</p><h2 id="achievements-title">Achievements</h2></div><AchievementList items={achievements.filter((item) => typeof item === 'string' || item.name || item.title)} /></section>}
    {certificates.some((certificate) => certificate.name) && <section className="experience-section" aria-labelledby="certificates-title"><div className="experience-section-heading"><p className="phase-five-kicker">03 · Credentials</p><h2 id="certificates-title">Certifications</h2></div><CertificateGallery certificates={certificates.filter((certificate) => certificate.name)} /></section>}
    {!hasContent && <div className="experience-empty"><svg className="experience-empty-circuit" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true"><path d="M12 0v110q0 16 16 16h34q16 0 16 16v158" /><circle cx="12" cy="0" r="4" /><circle cx="78" cy="300" r="4" /></svg><VerifiedEmptyState title="Career records are not available yet">Employment, internship, industrial training, certifications, and achievements will be added when verified information is provided.</VerifiedEmptyState></div>}
    <nav className="contextual-navigation" aria-label="Explore related pages"><p>Continue exploring</p><Link to="/resume">Resume</Link><Link to="/education">Education</Link><Link to="/contact">Contact</Link></nav>
  </div></div>
}
