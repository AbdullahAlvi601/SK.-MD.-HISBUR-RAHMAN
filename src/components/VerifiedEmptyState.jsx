import { FileText } from 'lucide-react'

export default function VerifiedEmptyState({ title, children, className = '' }) {
  return (
    <aside className={`verified-empty-state ${className}`.trim()} role="status">
      <span className="empty-state-mark" aria-hidden="true"><FileText size={18} strokeWidth={1.7} /></span>
      <div>
        <p className="empty-state-label">Awaiting verified information</p>
        <h3>{title}</h3>
        <p className="empty-state-copy">{children}</p>
      </div>
    </aside>
  )
}
