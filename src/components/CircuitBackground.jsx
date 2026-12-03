import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CircuitBackground() {
  const artworkRef = useRef(null)

  useEffect(() => {
    const paths = artworkRef.current?.querySelectorAll('[data-draw-path]')
    const artwork = artworkRef.current
    if (!paths?.length || !artwork) return undefined

    const setDocumentState = () => artwork.classList.toggle('is-document-hidden', document.hidden)
    setDocumentState()
    document.addEventListener('visibilitychange', setDocumentState)
    const observer = new IntersectionObserver(([entry]) => artwork.classList.toggle('is-active', entry.isIntersecting), { threshold: 0.08 })
    observer.observe(artwork)

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches) {
      gsap.set(paths, { strokeDasharray: 'none', strokeDashoffset: 0 })
      return () => {
        document.removeEventListener('visibilitychange', setDocumentState)
        observer.disconnect()
      }
    }

    const context = gsap.context(() => {
      paths.forEach((path) => {
        const pathLength = path.getTotalLength()
        gsap.fromTo(path, { strokeDasharray: pathLength, strokeDashoffset: pathLength }, {
          strokeDashoffset: 0,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: path, start: 'top 88%', once: true },
        })
      })
    }, artworkRef)

    return () => {
      context.revert()
      document.removeEventListener('visibilitychange', setDocumentState)
      observer.disconnect()
    }
  }, [])

  return (
    <div ref={artworkRef} className="circuit-background" aria-hidden="true">
      <svg className="circuit-traces" viewBox="0 0 1536 1050" preserveAspectRatio="none">
        <g className="trace-group">
          <path data-draw-path d="M690 245h-42q-20 0-20 20v67l-68 68q-12 12-12 29v48h-50" />
          <path data-draw-path d="M711 214h-46q-18 0-31 13l-54 54q-10 10-25 10h-35" />
          <path data-draw-path d="M846 86h-31q-15 0-24 12l-42 52h-58q-15 0-25 10l-34 35" />
          <path data-draw-path d="M890 580h122q22 0 36-14l18-18h292q19 0 30 14l39 40h81" />
          <path data-draw-path d="M1184 641h-34q-18 0-31 13l-35 36h-286q-19 0-33 14l-43 43h-64" />
          <path data-draw-path d="M224 1012h163q22 0 36-14l22-22h331q23 0 38-15l45-45h211q18 0 32-13l26-26h92" />
          <path className="trace-pulse" d="M690 245h-42q-20 0-20 20v67l-68 68q-12 12-12 29v48h-50" />
          <circle cx="558" cy="475" r="7" /><circle cx="690" cy="245" r="7" />
          <circle cx="1051" cy="548" r="8" /><circle cx="1362" cy="660" r="7" />
          <circle cx="465" cy="976" r="7" />
        </g>
      </svg>
      <TransmissionTower />
    </div>
  )
}

function TransmissionTower() {
  return (
    <svg className="transmission-tower" viewBox="0 0 250 500">
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path strokeWidth="2.2" d="M132 30 52 492m80-462 87 462M52 492h167M100 224h65M78 318h108M62 412h139" />
        <path strokeWidth="1.2" d="m132 30-32 194 65 94-87 94 122 80M132 30l33 194-79 94 107 94-83 80M100 224l65 0M78 318l108 0M62 412l139 0" />
        <path strokeWidth="1.8" d="M27 160h210m-14 0 12 15m-196-15-12 15M18 192h228m-12 0 10 14m-208-14-10 14" />
        <path strokeWidth="1.1" d="M27 160v-17m45 17v-17m66 17v-17m45 17v-17M18 192v-17m48 17v-17m66 17v-17m48 17v-17" />
        <path strokeWidth="1" opacity=".55" d="M4 206q62 33 128 0t116 0" />
      </g>
    </svg>
  )
}
