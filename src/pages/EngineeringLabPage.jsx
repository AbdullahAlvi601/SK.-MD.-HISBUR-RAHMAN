import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import CircuitSimulator from '../components/CircuitSimulator.jsx'
import Oscilloscope from '../components/Oscilloscope.jsx'
import OhmsLawCalculator from '../components/OhmsLawCalculator.jsx'
import { portfolio } from '../data/portfolio.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import './phase-four.css'

const modules = [
  { href: '#dc-circuit', index: '01', title: 'DC circuit' },
  { href: '#oscilloscope', index: '02', title: 'Oscilloscope' },
  { href: '#ohms-law', index: '03', title: 'Ohm’s Law' },
]

export default function EngineeringLabPage() {
  usePageMeta('Engineering Lab', 'Interactive educational demonstrations of basic electrical engineering concepts.')
  return (
    <div className="portfolio-page phase-four-page engineering-lab-page">
      <div className="page-width">
        <PageHeading eyebrow="Interactive Engineering Lab" title="Principles in motion">
          A small educational workbench for exploring electrical fundamentals. These browser-based demonstrations are illustrative models, not claims of completed projects or substitutes for real-world circuit design.
        </PageHeading>
        <nav className="lab-navigation" aria-label="Jump to lab module">{modules.map((module) => <a href={module.href} key={module.href}><span>{module.index}</span>{module.title}<span aria-hidden="true">↘</span></a>)}</nav>
        <div className="lab-disclaimer"><span aria-hidden="true">i</span><p>All values and waveforms are calculated in this page for learning. No hardware is connected, and the circuit view is not physical safety guidance.</p></div>
        <CircuitSimulator />
        <Oscilloscope />
        <OhmsLawCalculator />
        <nav className="contextual-navigation" aria-label="Explore related portfolio pages"><p>Continue exploring</p><Link to="/projects">Projects</Link><Link to="/skills">Skills</Link><Link to="/about">About Me · {portfolio.name}</Link></nav>
      </div>
    </div>
  )
}
