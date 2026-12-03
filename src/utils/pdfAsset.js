export function isPdfAssetResponse(ok, contentType, signature) {
  return Boolean(ok)
    && /^application\/pdf(?:\s*;|$)/i.test(contentType || '')
    && signature === '%PDF-'
}

export function readPdfSignature(bytes) {
  return bytes ? new TextDecoder().decode(bytes.slice(0, 5)) : ''
}

export function clampPdfZoom(value, minimum = 50, maximum = 240) {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) return minimum
  return Math.min(maximum, Math.max(minimum, numericValue))
}

export function getPdfPageAfterChange(currentPage, totalPages, change) {
  const safeTotal = Math.max(1, Math.floor(Number(totalPages) || 1))
  const safeCurrent = Math.min(safeTotal, Math.max(1, Math.floor(Number(currentPage) || 1)))
  return Math.min(safeTotal, Math.max(1, safeCurrent + Math.sign(Number(change) || 0)))
}

export function isAuthorizedResearchPdfPath(path) {
  return typeof path === 'string' && /^\/documents\/research\/[\w./-]+\.pdf$/i.test(path)
}
