import { useEffect } from 'react'
import { portfolio } from '../data/portfolio.js'

export function usePageMeta(pageTitle, description) {
  useEffect(() => {
    const title = `${pageTitle} | ${portfolio.name}`
    document.title = title

    const descriptionTag = document.querySelector('meta[name="description"]')
    descriptionTag?.setAttribute('content', description)

    const openGraphTitle = document.querySelector('meta[property="og:title"]')
    openGraphTitle?.setAttribute('content', title)

    const openGraphDescription = document.querySelector('meta[property="og:description"]')
    openGraphDescription?.setAttribute('content', description)
  }, [pageTitle, description])
}
