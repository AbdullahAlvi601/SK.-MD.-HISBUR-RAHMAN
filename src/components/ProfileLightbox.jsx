import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { portfolio } from '../data/portfolio.js'
import { useModalAccessibility } from '../hooks/useModalAccessibility.js'

export default function ProfileLightbox({ open, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useModalAccessibility({ open, onClose, dialogRef, initialFocusRef: closeButtonRef })

  return createPortal(
    <AnimatePresence initial={false}>
      {open && (
        <Motion.div
          className="profile-lightbox-backdrop"
          role="presentation"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
          onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}
        >
          <Motion.section
            ref={dialogRef}
            className="profile-lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`Expanded photograph of ${portfolio.name}`}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985, y: 4 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <img className="profile-lightbox-image" src={portfolio.profileImage} alt={`${portfolio.name} portrait`} width="2610" height="3480" />
            <button ref={closeButtonRef} className="profile-lightbox-close" type="button" aria-label="Close enlarged profile photograph" onClick={onClose}><X aria-hidden="true" /></button>
          </Motion.section>
        </Motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
