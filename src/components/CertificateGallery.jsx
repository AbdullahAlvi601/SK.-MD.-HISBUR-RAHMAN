import { useEffect, useRef, useState } from 'react'
import { ExternalLink, X } from 'lucide-react'

function safeVerificationUrl(value) {
  if (typeof value !== 'string') return null
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.toString() : null
  } catch { return null }
}

function CertificateCard({ certificate, onOpen }) {
  const [imageAvailable, setImageAvailable] = useState(Boolean(certificate.image))
  return <article className="certificate-card">
    {imageAvailable && <button className="certificate-image-button" type="button" onClick={onOpen} aria-label={`Preview ${certificate.name}`}><img src={certificate.image} alt={`${certificate.name} certificate`} onError={() => setImageAvailable(false)} /></button>}
    <div className="certificate-card-copy"><p className="career-type">Certificate</p><h3>{certificate.name}</h3>
      {certificate.issuer && <p>{certificate.issuer}</p>}{certificate.date && <p className="career-dates">{certificate.date}</p>}
      <div className="certificate-actions">{imageAvailable && <button type="button" onClick={onOpen}>Preview</button>}{safeVerificationUrl(certificate.verificationUrl) && <a href={safeVerificationUrl(certificate.verificationUrl)} target="_blank" rel="noopener noreferrer">Verify <ExternalLink size={14} aria-hidden="true" /></a>}</div>
    </div>
  </article>
}

export default function CertificateGallery({ certificates }) {
  const [selected, setSelected] = useState(null)
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!selected || !dialog) return undefined
    dialog.showModal()
    dialog.querySelector('button')?.focus()
    return () => {
      if (dialog.open) dialog.close()
      triggerRef.current?.focus()
    }
  }, [selected])
  if (!certificates.length) return null
  const openPreview = (certificate, event) => { triggerRef.current = event.currentTarget; setSelected(certificate) }
  return <>
    <div className="certificate-grid">{certificates.map((certificate, index) => <CertificateCard key={certificate.id || `${certificate.name}-${index}`} certificate={certificate} onOpen={(event) => openPreview(certificate, event)} />)}</div>
    {selected && <dialog className="certificate-dialog" ref={dialogRef} aria-labelledby="certificate-dialog-title" onClose={() => setSelected(null)} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
      <div className="certificate-dialog-content"><button className="certificate-dialog-close" type="button" aria-label="Close certificate preview" onClick={() => dialogRef.current?.close()}><X aria-hidden="true" /></button><p className="career-type">Certificate preview</p><h2 id="certificate-dialog-title">{selected.name}</h2>{selected.image && <img src={selected.image} alt={`${selected.name} certificate preview`} />}{selected.issuer && <p>{selected.issuer}</p>}{selected.date && <p>{selected.date}</p>}{safeVerificationUrl(selected.verificationUrl) && <a href={safeVerificationUrl(selected.verificationUrl)} target="_blank" rel="noopener noreferrer">Open verification page <ExternalLink size={15} aria-hidden="true" /></a>}</div>
    </dialog>}
  </>
}
