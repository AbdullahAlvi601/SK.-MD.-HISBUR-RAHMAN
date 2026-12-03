import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { portfolio } from '../data/portfolio.js'
import { useVerifiedResume } from '../hooks/useVerifiedResume.js'
import { useModalAccessibility } from '../hooks/useModalAccessibility.js'
import LazyPdfViewer from './LazyPdfViewer.jsx'
import VerifiedEmptyState from './VerifiedEmptyState.jsx'

export default function ResumeModal({ open, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const resume = useVerifiedResume()

  useModalAccessibility({ open, onClose, dialogRef, initialFocusRef: closeButtonRef })

  if (!open) return null

  return createPortal(
    <div className="resume-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="resume-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="resume-dialog-title" aria-describedby="resume-dialog-description">
        <div className="resume-dialog-heading">
          <div><p className="phase-five-kicker">Professional record</p><h2 id="resume-dialog-title">Resume</h2><p id="resume-dialog-description">Original CV document</p></div>
          <button ref={closeButtonRef} className="resume-dialog-close" type="button" aria-label="Close resume dialog" onClick={onClose}><X aria-hidden="true" /></button>
        </div>
        <div className="resume-dialog-content">
          {resume.checking && <p className="resume-dialog-status" role="status">Checking the original resume PDF…</p>}
          {!resume.checking && !resume.available && <VerifiedEmptyState title="The original resume is not available yet">The resume PDF has not been added. No generated or substitute document is displayed.</VerifiedEmptyState>}
          {resume.available && <LazyPdfViewer documentUrl={resume.url} downloadName={portfolio.resumeDownloadName} documentLabel={`${portfolio.name} resume`} />}
        </div>
      </section>
    </div>,
    document.body,
  )
}
