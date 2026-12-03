import { Mail, Phone } from 'lucide-react'
import PageHeading from '../components/PageHeading.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { portfolio } from '../data/portfolio.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import { getLinkedInUrl, getPublicEmail, getPublicPhone } from '../utils/portfolioLinks.js'
import LinkedInMark from '../components/LinkedInMark.jsx'
import './phase-five.css'

export default function ContactPage() {
  usePageMeta('Contact', `Contact options for ${portfolio.name}.`)
  const email = getPublicEmail(portfolio.contact.email)
  const phone = getPublicPhone(portfolio.contact.phone)
  const linkedIn = getLinkedInUrl(portfolio.links.linkedin)
  return <div className="portfolio-page phase-five-page contact-page"><div className="page-width">
    <div className="contact-layout">
      <div className="contact-intro">
        <PageHeading eyebrow="Start a conversation" title="Contact">For professional enquiries, project discussions, or a thoughtful exchange about engineering, use the options below.</PageHeading>
        <div className="contact-details" aria-label="Verified public contact information">
          <p className="contact-details-heading">Direct contact</p>
          {email && <a href={`mailto:${email}`} aria-label={`Email ${email}`}><span><Mail size={18} aria-hidden="true" /></span><span><small>Email address</small>{email}</span></a>}
          {phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} aria-label={`Call ${phone}`}><span><Phone size={18} aria-hidden="true" /></span><span><small>Phone number</small>{phone}</span></a>}
          {linkedIn && <a href={linkedIn} target="_blank" rel="noopener noreferrer" aria-label="Open verified LinkedIn profile in a new tab"><span><LinkedInMark size={18} /></span><span><small>LinkedIn profile</small>{new URL(linkedIn).hostname.replace(/^www\./, '')}{new URL(linkedIn).pathname}</span></a>}
          {!email && !phone && !linkedIn && <p className="contact-details-empty">Verified public contact details have not been provided yet.</p>}
        </div>
        <svg className="contact-circuit-art" viewBox="0 0 480 190" aria-hidden="true"><path d="M0 130h86q22 0 22-22V62q0-20 20-20h94m-45 106h92q18 0 18-18v-2q0-18 18-18h84q20 0 20-20V34q0-16 16-16h55" /><circle cx="0" cy="130" r="5" /><circle cx="465" cy="18" r="5" /></svg>
      </div>
      <ContactForm alternativeEmail={email} />
    </div>
  </div></div>
}
