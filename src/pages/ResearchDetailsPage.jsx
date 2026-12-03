import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ResearchArtwork from '../components/ResearchArtwork.jsx'
import ResearchDocument from '../components/ResearchDocument.jsx'
import { portfolio } from '../data/portfolio.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import './research-page.css'

export default function ResearchDetailsPage() {
  const { researchId } = useParams()
  const record = portfolio.research.find((item) => item?.id === researchId || item?.slug === researchId)
  usePageMeta(record?.title || 'Research record not found', record?.description || `Verified research record for ${portfolio.name}.`)
  if (!record) return <div className="portfolio-page research-page"><div className="page-width research-not-found"><p className="research-detail-label">Research record</p><h1>Research item not found</h1><p>This identifier does not match a configured research record.</p><Link className="research-back-link" to="/research"><ArrowLeft size={17} aria-hidden="true" /> Back to Research</Link></div></div>

  return <div className="portfolio-page research-page"><article className="page-width research-detail">
    <Link className="research-back-link" to="/research"><ArrowLeft size={17} aria-hidden="true" /> Back to Research</Link>
    <div className="research-detail-layout"><div className="research-detail-content"><p className="research-detail-label">{record.status || 'Research record'}</p><h1>{record.title}</h1><div className="research-circuit-divider" aria-hidden="true"><svg viewBox="0 0 520 22" preserveAspectRatio="none"><path d="M0 11h188l14-8 14 8h304" /><circle cx="202" cy="3" r="3" /></svg></div>{record.description && <p className="research-detail-description">{record.description}</p>}<dl className="research-metadata">{record.areas?.length > 0 && <div><dt>Research area</dt><dd>{record.areas.join(' · ')}</dd></div>}{record.tools?.length > 0 && <div><dt>Verified tool</dt><dd>{record.tools.join(' · ')}</dd></div>}</dl></div><ResearchArtwork variant={record.illustration} /></div>
    <ResearchDocument documentPath={record.document} title={record.title} />
    <nav className="research-detail-navigation" aria-label="Research navigation"><Link to="/research"><ArrowLeft size={17} aria-hidden="true" /> All research work</Link></nav>
  </article></div>
}
