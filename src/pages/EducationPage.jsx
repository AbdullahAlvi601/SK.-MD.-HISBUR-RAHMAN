import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import EducationTimeline from '../components/EducationTimeline.jsx'
import { portfolio } from '../data/portfolio.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import './education-page.css'

export default function EducationPage() {
  const reduceMotion = useReducedMotion()
  usePageMeta('Education', `Academic history for ${portfolio.name}.`)

  return (
    <Motion.div
      className="education-page portfolio-page"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="page-width">
        <div className="education-heading-row">
          <PageHeading eyebrow="Academic journey" title="Education">
            A circuit-inspired view of verified academic milestones.
          </PageHeading>
          <span className="education-heading-mark" aria-hidden="true">EEE / ACADEMIC RECORD</span>
        </div>
        <EducationTimeline />
        <nav className="contextual-navigation" aria-label="Explore related portfolio pages">
          <p>Continue exploring</p>
          <Link to="/about">About Me</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/projects">Projects</Link>
        </nav>
      </div>
    </Motion.div>
  )
}
