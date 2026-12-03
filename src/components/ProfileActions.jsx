import { Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { portfolio } from '../data/portfolio.js'
import { useVerifiedResume } from '../hooks/useVerifiedResume.js'
import { getLinkedInUrl } from '../utils/portfolioLinks.js'
import LinkedInMark from './LinkedInMark.jsx'

export default function ProfileActions({ className = '' }) {
  const resume = useVerifiedResume()
  const linkedIn = getLinkedInUrl(portfolio.links.linkedin)
  const hasActions = resume.available || linkedIn
  if (!hasActions) return null

  return (
    <nav className={`profile-actions ${className}`.trim()} aria-label="Professional links">
      {resume.available && <>
        <Link className="profile-action" to="/resume">View Resume</Link>
        <a className="profile-action" href={resume.url} download={portfolio.resumeDownloadName}>
          <Download aria-hidden="true" size={17} /> Download Resume
        </a>
      </>}
      {linkedIn && (
        <a className="profile-action" href={linkedIn} target="_blank" rel="noopener noreferrer">
          <LinkedInMark size={17} /> LinkedIn
        </a>
      )}
    </nav>
  )
}
