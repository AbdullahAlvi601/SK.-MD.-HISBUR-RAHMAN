import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { portfolio } from '../data/portfolio.js'
import EducationTimelineItem from './EducationTimelineItem.jsx'
import VerifiedEmptyState from './VerifiedEmptyState.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function EducationTimeline() {
  const timelineRef = useRef(null)
  const records = portfolio.education

  useEffect(() => {
    const tracks = timelineRef.current?.querySelectorAll('[data-education-track]')
    if (!tracks?.length) return undefined

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(tracks, { strokeDasharray: 'none', strokeDashoffset: 0 })
      return undefined
    }

    const context = gsap.context(() => {
      tracks.forEach((track) => {
        const pathLength = track.getTotalLength()
        gsap.fromTo(track, { strokeDasharray: pathLength, strokeDashoffset: pathLength }, {
          strokeDashoffset: 0,
          duration: 1.25,
          ease: 'power2.out',
          scrollTrigger: { trigger: track.closest('.education-timeline'), start: 'top 82%', once: true },
        })
      })
    }, timelineRef)

    return () => context.revert()
  }, [records.length])

  if (records.length === 0) {
    return (
      <div className="education-timeline education-timeline-empty" ref={timelineRef}>
        <svg className="education-circuit" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
          <path className="education-track" data-education-track d="M50 0V148H78" />
          <path className="education-pulse" d="M50 0V148H78" />
          <circle cx="50" cy="148" r="4" />
        </svg>
        <VerifiedEmptyState className="education-empty-card" title="Academic records are not configured yet">
          Qualifications, institutions, dates, results, and achievements will appear here when verified source information is available.
        </VerifiedEmptyState>
      </div>
    )
  }

  return (
    <div className="education-timeline" ref={timelineRef}>
      <svg className="education-circuit" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
        <path className="education-track" data-education-track d="M50 0V1000" />
        <path className="education-pulse" d="M50 0V1000" />
      </svg>
      <ol className="education-list">
        {records.map((record, index) => <EducationTimelineItem key={record.id || `${record.qualification}-${index}`} record={record} index={index} />)}
      </ol>
    </div>
  )
}
