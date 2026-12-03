import { Download, ExternalLink } from 'lucide-react'
import { useVerifiedPdfAsset } from '../hooks/useVerifiedResume.js'
import { isAuthorizedResearchPdfPath } from '../utils/pdfAsset.js'
import LazyPdfViewer from './LazyPdfViewer.jsx'

export default function ResearchDocument({ documentPath, title }) {
  const isAuthorizedPath = isAuthorizedResearchPdfPath(documentPath)
  const document = useVerifiedPdfAsset(isAuthorizedPath ? documentPath : null)
  if (!isAuthorizedPath || document.checking || !document.available) return null

  return <section className="research-document" aria-label="Authorized research document">
    <div className="research-document-heading"><div><p className="research-detail-label">Authorized document</p><h2>Research document</h2></div><div className="research-document-actions"><a href={document.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /> Open in new tab</a><a href={document.url} download={`${title}.pdf`}><Download size={16} aria-hidden="true" /> Download PDF</a></div></div>
    <LazyPdfViewer documentUrl={document.url} downloadName={`${title}.pdf`} documentLabel={title} />
  </section>
}
