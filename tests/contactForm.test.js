import test from 'node:test'
import assert from 'node:assert/strict'
import { isValidContactEndpoint, validateContactValues } from '../src/utils/contactForm.js'
import { clampPdfZoom, getPdfPageAfterChange, isAuthorizedResearchPdfPath, isPdfAssetResponse, readPdfSignature } from '../src/utils/pdfAsset.js'

test('contact form requires all fields and reports an invalid email', () => {
  const missing = validateContactValues({ fullName: '', email: '', subject: '', message: '' })
  assert.deepEqual(Object.keys(missing), ['fullName', 'email', 'subject', 'message'])
  assert.equal(validateContactValues({ fullName: 'A Person', email: 'bad-address', subject: 'Hello', message: 'Text' }).email, 'Enter a valid email address.')
})

test('contact form accepts complete values after trimming whitespace', () => {
  assert.deepEqual(validateContactValues({ fullName: ' A Person ', email: ' a@example.com ', subject: ' Subject ', message: ' A note ' }), {})
})

test('contact endpoint may be absent, but configured endpoint must be HTTP(S) and HTTPS in production', () => {
  assert.equal(isValidContactEndpoint(''), false)
  assert.equal(isValidContactEndpoint('not a url'), false)
  assert.equal(isValidContactEndpoint('http://localhost:4000/contact'), true)
  assert.equal(isValidContactEndpoint('http://localhost:4000/contact', true), false)
  assert.equal(isValidContactEndpoint('https://forms.example.com/contact', true), true)
})

test('resume asset validation rejects an HTML fallback and accepts a PDF signature', () => {
  assert.equal(isPdfAssetResponse(true, 'text/html', '<html'.slice(0, 5)), false)
  assert.equal(isPdfAssetResponse(false, 'application/pdf', '%PDF-'), false)
  const bytes = new TextEncoder().encode('%PDF-1.7')
  assert.equal(readPdfSignature(bytes), '%PDF-')
  assert.equal(isPdfAssetResponse(true, 'application/pdf', readPdfSignature(bytes)), true)
})

test('PDF viewer helpers constrain page navigation, zoom, and research document paths', () => {
  assert.equal(getPdfPageAfterChange(1, 2, -1), 1)
  assert.equal(getPdfPageAfterChange(1, 2, 1), 2)
  assert.equal(getPdfPageAfterChange(2, 2, 1), 2)
  assert.equal(clampPdfZoom(30), 50)
  assert.equal(clampPdfZoom(260), 240)
  assert.equal(isAuthorizedResearchPdfPath('/documents/research/thesis.pdf'), true)
  assert.equal(isAuthorizedResearchPdfPath('/documents/resume.pdf'), false)
  assert.equal(isAuthorizedResearchPdfPath('/documents/research/thesis.docx'), false)
})
