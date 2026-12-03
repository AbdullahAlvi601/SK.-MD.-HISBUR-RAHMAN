import { useState } from 'react'
import { Send } from 'lucide-react'
import { isValidContactEndpoint, validateContactValues } from '../utils/contactForm.js'
import { getPublicEmail } from '../utils/portfolioLinks.js'

const initialValues = { fullName: '', email: '', subject: '', message: '', website: '' }
const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || ''
const canSend = isValidContactEndpoint(endpoint, import.meta.env.PROD)

export default function ContactForm({ alternativeEmail }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function updateValue(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setStatus(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const nextErrors = validateContactValues(values)
    setErrors(nextErrors)
    setStatus(null)
    if (Object.keys(nextErrors).length > 0) {
      window.requestAnimationFrame(() => form.querySelector('[aria-invalid="true"]')?.focus())
      return
    }
    if (values.website.trim()) {
      setStatus({ type: 'error', message: 'This message could not be processed. Please try again.' })
      return
    }
    if (!canSend) return

    setIsSubmitting(true)
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ fullName: values.fullName.trim(), email: values.email.trim(), subject: values.subject.trim(), message: values.message.trim() }),
        signal: controller.signal,
      })
      if (!response.ok) throw new Error(`Contact service returned ${response.status}`)
      setStatus({ type: 'success', message: 'The configured contact service accepted your message.' })
      setValues(initialValues)
    } catch {
      setStatus({ type: 'error', message: 'The contact service could not accept your message. Please try again later.' })
    } finally {
      window.clearTimeout(timeout)
      setIsSubmitting(false)
    }
  }

  const inputFields = [
    { name: 'fullName', label: 'Full name', type: 'text', autoComplete: 'name', maxLength: 120 },
    { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email', maxLength: 254 },
    { name: 'subject', label: 'Subject', type: 'text', maxLength: 160 },
  ]

  const email = getPublicEmail(alternativeEmail)
  if (!canSend) return <section className="contact-form" aria-labelledby="contact-email-heading">
    <div className="contact-form-heading">
      <h2 id="contact-email-heading">Send an email</h2>
      <p>{email ? <>For enquiries, email <a href={`mailto:${email}`}>{email}</a>.</> : 'Online messaging is currently unavailable.'}</p>
    </div>
  </section>

  return <form className="contact-form" onSubmit={handleSubmit} noValidate>
    <div className="contact-form-heading"><p className="phase-five-kicker">Write a note</p><h2>Send a message</h2><p>All fields are required.</p></div>
    {inputFields.map((field) => <div className="contact-field" key={field.name}>
      <label htmlFor={`contact-${field.name}`}>{field.label}<span aria-hidden="true"> *</span></label>
      <input id={`contact-${field.name}`} name={field.name} type={field.type} autoComplete={field.autoComplete} maxLength={field.maxLength} value={values[field.name]} onChange={updateValue} aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name] ? `contact-${field.name}-error` : undefined} required />
      {errors[field.name] && <p className="contact-field-error" id={`contact-${field.name}-error`}>{errors[field.name]}</p>}
    </div>)}
    <div className="contact-field">
      <label htmlFor="contact-message">Message<span aria-hidden="true"> *</span></label>
      <textarea id="contact-message" name="message" rows="6" maxLength={5000} value={values.message} onChange={updateValue} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined} required />
      {errors.message && <p className="contact-field-error" id="contact-message-error">{errors.message}</p>}
    </div>
    <div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Website</label><input id="contact-website" name="website" tabIndex="-1" autoComplete="off" value={values.website} onChange={updateValue} /></div>
    <button className="contact-submit" type="submit" disabled={isSubmitting}><span>{isSubmitting ? 'Sending…' : 'Send message'}</span><Send size={17} aria-hidden="true" /></button>
    {status && <div className={`contact-form-status is-${status.type}`} role={status.type === 'error' ? 'alert' : 'status'} aria-live="polite"><p>{status.message}</p></div>}
  </form>
}
