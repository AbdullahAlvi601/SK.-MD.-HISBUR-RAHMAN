import { useCallback, useEffect, useRef, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'
import { ChevronLeft, ChevronRight, Download, ExternalLink, Maximize2, Minimize2, Minus, Plus } from 'lucide-react'
import { clampPdfZoom, getPdfPageAfterChange } from '../utils/pdfAsset.js'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'
import './pdf-viewer.css'

pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString()

function measure(element) {
  return { width: element?.clientWidth || 0, height: element?.clientHeight || 0 }
}

export default function PdfViewer({ documentUrl, downloadName, documentLabel = 'PDF document' }) {
  const viewerRef = useRef(null)
  const viewportRef = useRef(null)
  const [numPages, setNumPages] = useState(0)
  const [pageNumber, setPageNumber] = useState(1)
  const [pageSize, setPageSize] = useState(null)
  const [viewport, setViewport] = useState({ width: 0, height: 0 })
  const [zoom, setZoom] = useState(100)
  const [fitMode, setFitMode] = useState('page')
  const [loadError, setLoadError] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const element = viewportRef.current
    if (!element) return undefined
    const update = () => setViewport(measure(element))
    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const update = () => setIsFullscreen(document.fullscreenElement === viewerRef.current)
    document.addEventListener('fullscreenchange', update)
    return () => document.removeEventListener('fullscreenchange', update)
  }, [])

  const onDocumentLoad = useCallback(({ numPages: totalPages }) => {
    setNumPages(totalPages)
    setPageNumber((current) => Math.min(Math.max(current, 1), totalPages))
    setLoadError(false)
  }, [])

  const onPageLoad = useCallback((page) => {
    const size = page.getViewport({ scale: 1 })
    setPageSize({ width: size.width, height: size.height })
  }, [])

  const changeZoom = (amount) => {
    setFitMode('manual')
    setZoom(clampPdfZoom(renderedPercent + amount))
  }

  const renderedScale = (() => {
    if (!pageSize) return zoom / 100
    const availableWidth = Math.max(1, viewport.width - 32)
    const availableHeight = Math.max(1, viewport.height - 32)
    if (fitMode === 'width') return availableWidth / pageSize.width
    if (fitMode === 'page') return Math.min(availableWidth / pageSize.width, availableHeight / pageSize.height)
    return zoom / 100
  })()
  const renderedPercent = Math.round(renderedScale * 100)

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await viewerRef.current?.requestFullscreen()
    } catch {
      // Browsers that deny fullscreen retain the fully functional expanded viewer controls.
    }
  }

  const fallback = <div className="pdf-viewer-fallback" role="status"><p>This browser could not render the document in the portfolio viewer.</p><div><a href={documentUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" /> Open PDF</a><a href={documentUrl} download={downloadName}><Download size={16} aria-hidden="true" /> Download PDF</a></div></div>

  return <section className={`pdf-viewer${isFullscreen ? ' is-fullscreen' : ''}`} ref={viewerRef} aria-label={`${documentLabel} viewer`}>
    <div className="pdf-viewer-toolbar" aria-label="PDF viewer controls">
      <div className="pdf-toolbar-group pdf-page-controls">
        <button type="button" onClick={() => setPageNumber((value) => getPdfPageAfterChange(value, numPages, -1))} disabled={pageNumber <= 1 || loadError} aria-label="Previous page"><ChevronLeft aria-hidden="true" /></button>
        <span aria-live="polite">{numPages ? `Page ${pageNumber} of ${numPages}` : 'Loading pages'}</span>
        <button type="button" onClick={() => setPageNumber((value) => getPdfPageAfterChange(value, numPages, 1))} disabled={!numPages || pageNumber >= numPages || loadError} aria-label="Next page"><ChevronRight aria-hidden="true" /></button>
      </div>
      <div className="pdf-toolbar-group pdf-zoom-controls">
        <button type="button" onClick={() => changeZoom(-10)} disabled={renderedPercent <= 50 || loadError} aria-label="Zoom out"><Minus aria-hidden="true" /></button>
        <span aria-live="polite">{renderedPercent}%</span>
        <button type="button" onClick={() => changeZoom(10)} disabled={renderedPercent >= 240 || loadError} aria-label="Zoom in"><Plus aria-hidden="true" /></button>
        <button type="button" className={fitMode === 'width' ? 'is-active' : ''} onClick={() => setFitMode('width')} disabled={loadError}>Fit width</button>
        <button type="button" className={fitMode === 'page' ? 'is-active' : ''} onClick={() => setFitMode('page')} disabled={loadError}>Fit page</button>
      </div>
      <div className="pdf-toolbar-group pdf-document-actions">
        <button type="button" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit full screen viewer' : 'Expand viewer'}>{isFullscreen ? <Minimize2 aria-hidden="true" /> : <Maximize2 aria-hidden="true" />}</button>
        <a href={documentUrl} download={downloadName} aria-label="Download PDF"><Download aria-hidden="true" /></a>
        <a href={documentUrl} target="_blank" rel="noopener noreferrer" aria-label="Open PDF in new tab"><ExternalLink aria-hidden="true" /></a>
      </div>
    </div>
    <div className="pdf-viewer-viewport" ref={viewportRef}>
      {loadError ? fallback : <Document key={documentUrl} file={documentUrl} onLoadSuccess={onDocumentLoad} onLoadError={() => setLoadError(true)} loading={<p className="pdf-viewer-status" role="status">Loading original PDF…</p>} error={fallback} noData={fallback}>
        <Page pageNumber={pageNumber} scale={renderedScale} onLoadSuccess={onPageLoad} renderTextLayer renderAnnotationLayer loading={<p className="pdf-viewer-status" role="status">Rendering page…</p>} />
      </Document>}
    </div>
  </section>
}
