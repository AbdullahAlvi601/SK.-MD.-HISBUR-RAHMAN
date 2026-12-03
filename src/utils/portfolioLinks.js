export function getLinkedInUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null
  try {
    const url = new URL(value.trim())
    if (url.protocol !== 'https:' || !['linkedin.com', 'www.linkedin.com'].includes(url.hostname.toLowerCase())) return null
    if (!/^\/in\/[a-z0-9_%.-]+\/?$/i.test(url.pathname)) return null
    return url.toString()
  } catch {
    return null
  }
}

export function getPublicEmail(value) {
  if (typeof value !== 'string') return null
  const email = value.trim()
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null
}

export function getPublicPhone(value) {
  if (typeof value !== 'string') return null
  const phone = value.trim()
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15 ? phone : null
}

export function getResumeUrl(path, baseUrl = '/') {
  if (typeof path !== 'string' || !path.trim()) return null
  const relativePath = path.trim().replace(/^\/+/, '')
  return `${baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`}${relativePath}`
}
