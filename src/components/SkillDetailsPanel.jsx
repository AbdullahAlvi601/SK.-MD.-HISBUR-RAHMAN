import { motion as Motion, useReducedMotion } from 'framer-motion'
import VerifiedEmptyState from './VerifiedEmptyState.jsx'

function skillName(skill) {
  return typeof skill === 'string' ? skill : skill.name
}

export default function SkillDetailsPanel({ category }) {
  const reduceMotion = useReducedMotion()

  if (!category) {
    return (
      <VerifiedEmptyState className="skill-details-empty" title="Verified skill information is not available yet">
        Skill categories and details will be shown here after they are added to the portfolio data.
      </VerifiedEmptyState>
    )
  }

  const skills = category.skills || []
  const isPlaceholder = category.isPlaceholder === true

  return (
    <Motion.section
      key={category.id}
      className="skill-details-panel"
      aria-labelledby="skill-details-title"
      aria-live="polite"
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <p className="skill-detail-kicker">{isPlaceholder ? 'Development preview · not verified' : 'Verified category'}</p>
      <h2 id="skill-details-title">{category.name}</h2>
      {category.summary && <p className="skill-category-summary">{category.summary}</p>}
      {skills.length > 0 ? (
        <ul className="verified-skill-list">
          {skills.map((skill, index) => (
            <li key={skill.id || `${skillName(skill)}-${index}`}>
              <h3>{skillName(skill)}</h3>
              {typeof skill !== 'string' && skill.details && <p>{skill.details}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="skill-no-details">
          {isPlaceholder
            ? 'This preview node contains no skill data and does not represent a confirmed ability.'
            : 'No verified skills have been added to this category yet.'}
        </p>
      )}
    </Motion.section>
  )
}
