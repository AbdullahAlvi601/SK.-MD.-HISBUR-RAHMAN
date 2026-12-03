import { useEffect, useRef } from 'react'
import { Activity, Cpu, Settings, Zap } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const categoryIcons = { activity: Activity, cpu: Cpu, settings: Settings, zap: Zap }
const nodePositions = [
  { x: 145, y: 105 }, { x: 615, y: 105 }, { x: 145, y: 335 }, { x: 615, y: 335 },
  { x: 92, y: 220 }, { x: 668, y: 220 }, { x: 380, y: 55 }, { x: 380, y: 385 },
]

function skillRoute(position) {
  if (position.x === 380) {
    return position.y < 220 ? `M380 158 V${position.y + 42}` : `M380 282 V${position.y - 42}`
  }
  const fromLeft = position.x < 380
  const startX = fromLeft ? 305 : 455
  const endX = fromLeft ? position.x + 72 : position.x - 72
  const direction = position.y < 220 ? -1 : 1
  const bendY = position.y + (direction * 42)
  const controlX = fromLeft ? Math.max(endX + 12, startX - 50) : Math.min(endX - 12, startX + 50)
  return `M${startX} 220 H${controlX} Q${endX} 220 ${endX} ${220 + (direction * 14)} V${bendY} Q${endX} ${position.y} ${endX + (fromLeft ? 14 : -14)} ${position.y} H${position.x}`
}

export default function SkillCircuitBoard({ categories, selectedId, onSelect }) {
  const boardRef = useRef(null)
  const positionedCategories = categories.map((category, index) => ({
    ...category,
    position: category.position || nodePositions[index % nodePositions.length],
  }))

  useEffect(() => {
    const tracks = boardRef.current?.querySelectorAll('[data-skill-track]')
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
          duration: 1.15,
          ease: 'power2.out',
          scrollTrigger: { trigger: boardRef.current, start: 'top 84%', once: true },
        })
      })
    }, boardRef)

    return () => context.revert()
  }, [categories.length])

  return (
    <div className={`skill-board${categories.length === 0 ? ' is-empty' : ''}`} ref={boardRef}>
      <svg className="skill-board-traces" viewBox="0 0 760 440" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="skill-board-grid" width="38" height="38" patternUnits="userSpaceOnUse">
            <path d="M38 0H0V38" fill="none" stroke="currentColor" strokeOpacity=".09" strokeWidth=".7" />
          </pattern>
        </defs>
        <rect width="760" height="440" fill="url(#skill-board-grid)" />
        {positionedCategories.map((category) => (
          <g key={category.id}>
            <path className="skill-track" data-skill-track d={skillRoute(category.position)} />
            <path className="skill-track-pulse" d={skillRoute(category.position)} />
            <circle className="skill-track-node" cx={category.position.x} cy={category.position.y} r="4" />
          </g>
        ))}
      </svg>

      <div className="skill-core" aria-hidden="true">
        <svg className="skill-core-chip" viewBox="0 0 150 130">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M42 26h66v78H42zM55 40h40v50H55z" />
            <path d="M52 17v9m14-9v9m14-9v9m14-9v9m14-9v9m-56 78v9m14-9v9m14-9v9m14-9v9m14-9v9M33 38h9m-9 14h9m-9 14h9m-9 14h9m-9 14h9m66-56h9m-9 14h9m-9 14h9m-9 14h9m-9 14h9" />
            <path d="M63 54h26M63 63h26M63 72h18" stroke="var(--copper)" />
            <circle cx="75" cy="99" r="2.5" fill="var(--copper)" />
          </g>
        </svg>
        <span>Engineering index</span>
      </div>

      <ul className="skill-node-list" aria-label="Skill categories">
        {positionedCategories.map((category) => {
          const Icon = categoryIcons[category.icon] || Zap
          const isSelected = category.id === selectedId
          return (
            <li
              key={category.id}
              style={{ '--node-x': `${(category.position.x / 760) * 100}%`, '--node-y': `${(category.position.y / 440) * 100}%` }}
            >
              <button
                className={`skill-node${isSelected ? ' is-selected' : ''}`}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(category.id)}
              >
                <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                <span>{category.name}</span>
                {category.isPlaceholder && <small>Preview</small>}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
