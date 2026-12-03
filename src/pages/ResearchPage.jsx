import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ResearchArtwork from '../components/ResearchArtwork.jsx'
import VerifiedEmptyState from '../components/VerifiedEmptyState.jsx'
import { portfolio } from '../data/portfolio.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import './research-page.css'

export default function ResearchPage() {
  usePageMeta('Research', `Verified undergraduate thesis records for ${portfolio.name}.`)
  const records = portfolio.research.filter((record) => record?.title && (record.slug || record.id))
  return <div className="portfolio-page research-page"><div className="page-width">
    <header className="research-intro"><p className="research-detail-label">Academic work</p><h1>Research</h1><p>Verified undergraduate thesis records from the original CV. These entries are presented as thesis work, not as published papers.</p></header>
    {records.length > 0 ? <div className="research-editorial-grid">{records.map((record) => <article className="research-editorial-card" key={record.id || record.slug}>
      <ResearchArtwork variant={record.illustration} />
      <div className="research-card-copy"><p className="research-detail-label">{record.status || 'Research record'}</p><h2>{record.title}</h2>{record.description && <p className="research-card-description">{record.description}</p>}<div className="research-card-metadata">{record.areas?.length > 0 && <p><span>Area</span>{record.areas.join(' · ')}</p>}{record.tools?.length > 0 && <p><span>Tool</span>{record.tools.join(' · ')}</p>}</div><Link className="research-details-link" to={`/research/${record.slug || record.id}`}>Research details <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
    </article>)}</div> : <VerifiedEmptyState title="No verified research records are configured">Research records will appear here when verified source information is available.</VerifiedEmptyState>}
  </div></div>
}
