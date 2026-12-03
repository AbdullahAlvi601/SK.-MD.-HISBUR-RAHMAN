import { motion as Motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { portfolio } from '../data/portfolio.js'
import ElectricalSchematic from './ElectricalSchematic.jsx'
import OscilloscopeWaveform from './OscilloscopeWaveform.jsx'
import MobileCircuitFrame from './MobileCircuitFrame.jsx'
import PortraitFrame from './PortraitFrame.jsx'
import { useVerifiedResume } from '../hooks/useVerifiedResume.js'
import { getLinkedInUrl } from '../utils/portfolioLinks.js'
import LinkedInMark from './LinkedInMark.jsx'

const titleVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}
const lineVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function HeroSection() {
  const reduceMotion = useReducedMotion()
  const resume = useVerifiedResume()
  const linkedIn = getLinkedInUrl(portfolio.links.linkedin)
  const nameParts = portfolio.name.trim().split(/\s+/)
  const nameBreak = Math.ceil(nameParts.length / 2)
  const entrance = reduceMotion ? false : 'hidden'
  const isVisible = reduceMotion ? undefined : 'visible'

  return (
    <section className="hero-section" aria-labelledby="hero-title" data-circuit-zone>
      <div className="hero-teal-panel" aria-hidden="true" />
      <div className="hero-inner">
        <Motion.div className="hero-copy" initial={entrance} animate={isVisible} variants={titleVariants}>
          <Motion.div className="hero-identity" variants={titleVariants}>
            <Motion.p className="hero-eyebrow" variants={lineVariants}>
              <span>Engineering portfolio</span><i aria-hidden="true" />
            </Motion.p>
            <Motion.h1 id="hero-title" aria-label={portfolio.name} variants={titleVariants}>
              <Motion.span variants={lineVariants}>{nameParts.slice(0, nameBreak).join(' ')}</Motion.span>
              <Motion.span variants={lineVariants}>{nameParts.slice(nameBreak).join(' ')}</Motion.span>
            </Motion.h1>
            <Motion.p className="hero-discipline" variants={lineVariants}>{portfolio.discipline.replace(' and ', ' & ')}</Motion.p>
          </Motion.div>
          <Motion.div className="hero-after-photo" variants={titleVariants}>
            <Motion.p className="hero-intro" variants={lineVariants}>
              An engineering portfolio for verified work, academic foundations, and the systems that connect them.
            </Motion.p>
            <Motion.div className="hero-actions" variants={lineVariants}>
              <Link className="button button-primary" to="/projects">Explore Projects <ArrowRight aria-hidden="true" size={20} /></Link>
              <Link className="button button-secondary" to="/about">About Me</Link>
            </Motion.div>
            {(resume.available || linkedIn) && (
              <Motion.div className="hero-utility-links" variants={lineVariants}>
                {resume.available && <>
                  <Link to="/resume">View Resume</Link>
                  <a href={resume.url} download={portfolio.resumeDownloadName}><Download aria-hidden="true" size={15} /> Download Resume</a>
                </>}
                {linkedIn && <a href={linkedIn} target="_blank" rel="noopener noreferrer"><LinkedInMark size={15} /> LinkedIn</a>}
              </Motion.div>
            )}
          </Motion.div>
        </Motion.div>

        <Motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, x: 28 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <MobileCircuitFrame />
          <PortraitFrame priority />
          <ElectricalSchematic />
          <OscilloscopeWaveform />
        </Motion.div>
      </div>
    </section>
  )
}
