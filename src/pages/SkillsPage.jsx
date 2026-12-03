import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import SkillCircuitBoard from '../components/SkillCircuitBoard.jsx'
import SkillDetailsPanel from '../components/SkillDetailsPanel.jsx'
import { portfolio } from '../data/portfolio.js'
import { skillCategoryPlaceholders } from '../data/skillCategoryPlaceholders.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import './skills-page.css'

function normalizeSkill(skill, index) {
  if (typeof skill !== 'string') return skill
  return { id: `${skill.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${index}`, name: skill }
}

function getVerifiedCategories() {
  const categories = portfolio.skills.map((category, index) => ({
    ...category,
    id: category.id || `skill-category-${index}`,
    name: category.name || category.category,
    position: category.position || undefined,
    skills: (category.skills || []).map(normalizeSkill),
    isPlaceholder: false,
  }))

  if (portfolio.softwareTools.length > 0) {
    categories.push({
      id: 'software-tools',
      name: 'Software tools',
      icon: 'cpu',
      skills: portfolio.softwareTools.map(normalizeSkill),
      isPlaceholder: false,
    })
  }
  if (portfolio.softSkills.length > 0) {
    categories.push({
      id: 'soft-skills',
      name: 'Soft skills',
      icon: 'activity',
      skills: portfolio.softSkills.map(normalizeSkill),
      isPlaceholder: false,
    })
  }
  return categories
}

export default function SkillsPage() {
  usePageMeta('Skills', `Verified engineering skills and tools for ${portfolio.name}.`)
  const categories = useMemo(() => {
    const verified = getVerifiedCategories()
    if (verified.length > 0) return verified
    return import.meta.env.DEV ? skillCategoryPlaceholders : []
  }, [])
  const [selectedId, setSelectedId] = useState(categories[0]?.id || null)
  const selectedCategory = categories.find((category) => category.id === selectedId) || null
  const developmentPreview = import.meta.env.DEV && categories.some((category) => category.isPlaceholder)

  return (
    <div className="skills-page portfolio-page">
      <div className="page-width">
        <PageHeading eyebrow="Technical index" title="Skills">
          Browse verified skill categories and their supporting details.
        </PageHeading>

        {developmentPreview && (
          <p className="skill-preview-notice" role="note">
            Development preview: sample category labels are for interaction testing only. They are not verified skills and are omitted from production.
          </p>
        )}

        <div className="skills-explorer">
          <SkillCircuitBoard categories={categories} selectedId={selectedId} onSelect={setSelectedId} />
          <SkillDetailsPanel category={selectedCategory} />
        </div>

        <nav className="contextual-navigation" aria-label="Explore related portfolio pages">
          <p>Continue exploring</p>
          <Link to="/about">About Me</Link>
          <Link to="/education">Education</Link>
          <Link to="/projects">Projects</Link>
        </nav>
      </div>
    </div>
  )
}
