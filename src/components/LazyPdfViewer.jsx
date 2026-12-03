import { lazy, Suspense } from 'react'

const PdfViewer = lazy(() => import('./PdfViewer.jsx'))

export default function LazyPdfViewer(props) {
  return (
    <Suspense fallback={<div className="pdf-viewer-loading" role="status">Preparing the original PDF viewer…</div>}>
      <PdfViewer {...props} />
    </Suspense>
  )
}
