import { useCallback, useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { portfolio } from '../data/portfolio.js'
import ProfileLightbox from './ProfileLightbox.jsx'
import './portrait-frame.css'

export default function PortraitFrame({ priority = false }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const closeLightbox = useCallback(() => setIsLightboxOpen(false), [])

  return (
    <>
      <div className="portrait-frame-shell">
        <button className="portrait-frame-trigger" type="button" aria-label={`Open enlarged photograph of ${portfolio.name}`} onClick={() => setIsLightboxOpen(true)}>
          <span className="portrait-frame">
            <img
              src={portfolio.profileImage}
              alt={portfolio.name}
              width="2610"
              height="3480"
              loading={priority ? 'eager' : 'lazy'}
              fetchPriority={priority ? 'high' : 'auto'}
              decoding="async"
            />
          </span>
          <span className="portrait-frame-outline" aria-hidden="true" />
          <span className="portrait-expand-action" aria-hidden="true"><Maximize2 size={19} /></span>
        </button>
      </div>
      <ProfileLightbox open={isLightboxOpen} onClose={closeLightbox} />
    </>
  )
}
