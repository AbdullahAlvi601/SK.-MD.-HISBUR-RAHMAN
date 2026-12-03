import { useEffect, useState } from 'react'
import { portfolio } from '../data/portfolio.js'
import { getResumeUrl } from '../utils/portfolioLinks.js'
import { isPdfAssetResponse, readPdfSignature } from '../utils/pdfAsset.js'

const pdfCheckPromises = new Map()

async function checkPdf(url) {
  if (!url) return false
  try {
    const response = await fetch(url, { headers: { Range: 'bytes=0-4' } })
    const mimeType = response.headers.get('content-type') || ''
    if (!response.ok || !/^application\/pdf(?:\s*;|$)/i.test(mimeType)) {
      await response.body?.cancel()
      return false
    }
    const reader = response.body?.getReader()
    if (!reader) return false
    const { value } = await reader.read()
    await reader.cancel()
    return isPdfAssetResponse(response.ok, mimeType, readPdfSignature(value))
  } catch {
    return false
  }
}

export function verifyPdfAsset(url) {
  if (!url) return Promise.resolve({ available: false, url: null })
  if (!pdfCheckPromises.has(url)) {
    pdfCheckPromises.set(url, checkPdf(url).then((available) => ({ available, url })))
  }
  return pdfCheckPromises.get(url)
}

export function useVerifiedPdfAsset(url) {
  const [state, setState] = useState({ available: false, checking: Boolean(url), url: url || null })
  useEffect(() => {
    let mounted = true
    verifyPdfAsset(url).then((result) => {
      if (mounted) setState({ ...result, checking: false })
    })
    return () => { mounted = false }
  }, [url])
  return state
}

export function verifyResumeAsset() {
  return verifyPdfAsset(getResumeUrl(portfolio.resumeFile, import.meta.env.BASE_URL))
}

export function useVerifiedResume() {
  return useVerifiedPdfAsset(getResumeUrl(portfolio.resumeFile, import.meta.env.BASE_URL))
}
