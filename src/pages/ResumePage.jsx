import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import LazyPdfViewer from '../components/LazyPdfViewer.jsx'
import VerifiedEmptyState from '../components/VerifiedEmptyState.jsx'
import { portfolio } from '../data/portfolio.js'
import { useVerifiedResume } from '../hooks/useVerifiedResume.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import './phase-five.css'

export default function ResumePage() {
  usePageMeta('Resume', `Resume and professional profile links for ${portfolio.name}.`)
  const resume = useVerifiedResume()
  return <div className="portfolio-page phase-five-page resume-page"><div className="page-width">
    <PageHeading eyebrow="Professional record" title="Resume">Original CV document with accessible page and viewing controls.</PageHeading>
    {resume.checking && <p className="resume-checking" role="status">Checking the original resume PDF…</p>}
    {!resume.checking && !resume.available && <VerifiedEmptyState title="The original resume is not available yet">The resume PDF has not been added. No substitute document is displayed.</VerifiedEmptyState>}
    {resume.available && <LazyPdfViewer documentUrl={resume.url} downloadName={portfolio.resumeDownloadName} documentLabel={`${portfolio.name} resume`} />}
    <nav className="contextual-navigation" aria-label="Explore related pages"><p>Continue exploring</p><Link to="/experience">Experience</Link><Link to="/education">Education</Link><Link to="/contact">Contact</Link></nav>
  </div></div>
}
