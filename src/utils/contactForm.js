export function validateContactValues(values) {
  const errors = {}
  if (!values.fullName?.trim()) errors.fullName = 'Enter your full name.'
  if (!values.email?.trim()) errors.email = 'Enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!values.subject?.trim()) errors.subject = 'Enter a subject.'
  if (!values.message?.trim()) errors.message = 'Enter a message.'
  return errors
}

export function isValidContactEndpoint(value, isProduction = false) {
  if (typeof value !== 'string' || !value.trim()) return false
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) && (!isProduction || url.protocol === 'https:')
  } catch {
    return false
  }
}
