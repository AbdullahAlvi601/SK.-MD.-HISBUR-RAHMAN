import { motion as Motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import PortraitFrame from '../components/PortraitFrame.jsx'
import ProfileActions from '../components/ProfileActions.jsx'
import VerifiedEmptyState from '../components/VerifiedEmptyState.jsx'
import EducationTimeline from '../components/EducationTimeline.jsx'
import ExperienceTimeline from '../components/ExperienceTimeline.jsx'
import CertificateGallery from '../components/CertificateGallery.jsx'
import { portfolio } from '../data/portfolio.js'
import { getCareerRecords } from '../data/portfolioSelectors.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import './about-page.css'
import './education-page.css'
import './phase-five.css'

function formatList(values) {
  return values.map((value) => typeof value === 'string' ? value : value.name).filter(Boolean)
}

export default function AboutPage() {
  const reduceMotion = useReducedMotion()
  usePageMeta('About Me', `Professional profile for ${portfolio.name}, ${portfolio.discipline}.`)

  const profileSections = [
    { title: 'Personal background', content: portfolio.about.personalBackground },
    { title: 'Career objective', content: portfolio.about.careerObjective },
    { title: 'Engineering interests', content: formatList(portfolio.about.engineeringInterests) },
    { title: 'Professional values', content: formatList(portfolio.about.professionalValues) },
  ].filter(({ content }) => Array.isArray(content) ? content.length > 0 : Boolean(content))
  const careerRecords = getCareerRecords().filter((record) => record.position || record.role || record.title || record.organization || record.company)

  return (
    <Motion.div
      className="about-page portfolio-page"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="page-width">
        <PageHeading eyebrow="Professional profile" title="About Me" />

        <div className="about-layout">
          <aside className="about-portrait" aria-label="Profile portrait">
            <svg className="about-circuit-lines" viewBox="0 0 440 560" aria-hidden="true">
              <path d="M4 142h53q18 0 18-18V74q0-18 18-18h70m270 350h-54q-18 0-18 18v32q0 18-18 18h-66" />
              <circle cx="4" cy="142" r="5" /><circle cx="436" cy="406" r="5" />
            </svg>
            <PortraitFrame />
          </aside>

          <div className="about-content">
            <div className="about-identity">
              <p className="section-kicker">Electrical &amp; Electronic Engineering</p>
              <h2>{portfolio.name}</h2>
              <p className="about-discipline">{portfolio.discipline}</p>
            </div>

            {portfolio.about.professionalSummary ? (
              <p className="about-summary">{portfolio.about.professionalSummary}</p>
            ) : (
              <VerifiedEmptyState title="Professional introduction pending">
                A concise profile summary will be added once it can be based on verified source materials.
              </VerifiedEmptyState>
            )}

            {profileSections.length > 0 && (
              <div className="about-detail-list">
                {profileSections.map(({ title, content }) => (
                  <section className="about-detail" key={title}>
                    <h3>{title}</h3>
                    {Array.isArray(content)
                      ? <ul>{content.map((item) => <li key={item}>{item}</li>)}</ul>
                      : <p>{content}</p>}
                  </section>
                ))}
              </div>
            )}

            <ProfileActions className="about-profile-actions" />
          </div>
        </div>

        <section className="about-background-section" id="education" aria-labelledby="about-education-title">
          <header className="about-background-heading"><p className="section-kicker">Academic foundations</p><h2 id="about-education-title">Education</h2></header>
          <EducationTimeline />
        </section>

        <section className="about-background-section" id="experience" aria-labelledby="about-experience-title">
          <header className="about-background-heading"><p className="section-kicker">Professional journey</p><h2 id="about-experience-title">Experience &amp; achievements</h2></header>
          {careerRecords.length > 0 ? <ExperienceTimeline records={careerRecords} /> : <VerifiedEmptyState title="Career records are not available yet">Employment, internships, and industrial training will appear here when verified details are provided.</VerifiedEmptyState>}
          {portfolio.achievements.some((item) => typeof item === 'string' || item?.name || item?.title) && <div className="about-achievement-list">{portfolio.achievements.map((item, index) => { const achievement = typeof item === 'string' ? { name: item } : item; return achievement.name || achievement.title ? <article key={achievement.id || index}><span>{achievement.type || 'Achievement'}</span><h3>{achievement.name || achievement.title}</h3>{achievement.details && <p>{achievement.details}</p>}</article> : null })}</div>}
          {portfolio.certificates.some((certificate) => certificate?.name) && <div className="about-certificates"><h3>Certifications</h3><CertificateGallery certificates={portfolio.certificates.filter((certificate) => certificate.name)} /></div>}
        </section>

        <nav className="contextual-navigation" aria-label="Explore related portfolio pages">
          <p>Continue exploring</p>
          <Link to="/skills">Skills <ArrowUpRight aria-hidden="true" size={17} /></Link>
          <Link to="/projects">Projects <ArrowUpRight aria-hidden="true" size={17} /></Link>
        </nav>
      </div>
    </Motion.div>
  )
}
