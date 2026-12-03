import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function formatDates(record) {
  return record.duration || [record.startDate, record.endDate || (record.current ? 'Present' : null)].filter(Boolean).join(' · ')
}

function ExperienceItem({ record, index }) {
  const responsibilities = record.responsibilities || []
  const contributions = record.technicalContributions || []
  const position = record.position || record.role || record.title
  const organization = record.organization || record.company
  const hasDetails = record.details || responsibilities.length > 0 || contributions.length > 0
  return (
    <li className={`career-item${index % 2 ? ' is-reversed' : ''}`}>
      <span className="career-node" aria-hidden="true" />
      <article className="career-card">
        <p className="career-type">{record.recordType}</p>
        {position && <h3>{position}</h3>}
        {organization && <p className="career-organization">{organization}</p>}
        {formatDates(record) && <p className="career-dates">{formatDates(record)}</p>}
        {record.details && <p className="career-summary">{record.details}</p>}
        {hasDetails && (responsibilities.length + contributions.length > 0) && (
          <details className="career-detail-disclosure">
            <summary>Responsibilities and contributions</summary>
            {responsibilities.length > 0 && <div><h4>Responsibilities</h4><ul>{responsibilities.map((item, i) => <li key={`${i}-${item}`}>{item}</li>)}</ul></div>}
            {contributions.length > 0 && <div><h4>Technical contributions</h4><ul>{contributions.map((item, i) => <li key={`${i}-${item}`}>{item}</li>)}</ul></div>}
          </details>
        )}
      </article>
    </li>
  )
}

export default function ExperienceTimeline({ records }) {
  const timelineRef = useRef(null)
  useEffect(() => {
    const tracks = timelineRef.current?.querySelectorAll('[data-career-track]')
    if (!tracks?.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const context = gsap.context(() => {
      tracks.forEach((track) => {
        const pathLength = track.getTotalLength()
        gsap.fromTo(track, { strokeDasharray: pathLength, strokeDashoffset: pathLength }, {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: track.closest('.career-timeline'), start: 'top 82%', once: true },
        })
      })
    }, timelineRef)
    return () => context.revert()
  }, [records.length])

  if (!records.length) return null
  return <div className="career-timeline" ref={timelineRef}>
    <svg className="career-circuit" viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true"><path data-career-track className="career-track" d="M50 0V1000" /><path className="career-pulse" d="M50 0V1000" /></svg>
    <ol className="career-list">{records.map((record, index) => <ExperienceItem key={record.id || `${record.organization || record.company || record.position || record.role}-${index}`} record={record} index={index} />)}</ol>
  </div>
}
