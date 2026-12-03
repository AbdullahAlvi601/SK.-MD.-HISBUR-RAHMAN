import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHeading from '../components/PageHeading.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import VerifiedEmptyState from '../components/VerifiedEmptyState.jsx'
import { portfolio } from '../data/portfolio.js'
import { projectPlaceholders } from '../data/projectPlaceholders.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import './phase-four.css'

export default function ProjectsPage() {
  usePageMeta('Projects', `Engineering project case studies for ${portfolio.name}.`)
  const projects = import.meta.env.DEV && portfolio.projects.length === 0 ? projectPlaceholders : portfolio.projects
  const categories = useMemo(() => ['All', ...new Set(projects.map((project) => project.category).filter(Boolean))], [projects])
  const [activeCategory, setActiveCategory] = useState('All')
  const visibleProjects = activeCategory === 'All' ? projects : projects.filter((project) => project.category === activeCategory)
  const featured = projects.find((project) => !project.isPlaceholder && project.featured)

  return (
    <div className="portfolio-page phase-four-page projects-page">
      <div className="page-width">
        <PageHeading eyebrow="Engineering work" title="Projects">
          A collection of engineering work, methods, and outcomes. Project entries will appear here as verified details become available.
        </PageHeading>
        {import.meta.env.DEV && projects.some((project) => project.isPlaceholder) && <p className="phase-preview-note" role="note">Development preview only. These sample cards are visual scaffolding, not completed or claimed projects.</p>}
        {featured && <section className="featured-project-panel" aria-labelledby="featured-project-title">
          <div><p className="phase-section-kicker">Featured case study</p><h2 id="featured-project-title">{featured.title}</h2><p>{featured.description}</p><Link to={`/projects/${featured.slug || featured.id}`} className="phase-text-link">Explore case study <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
          {featured.image && <img src={featured.image} alt={featured.imageAlt || ''} />}
        </section>}
        {categories.length > 1 && <nav className="project-filters" aria-label="Filter projects by category">
          {categories.map((category) => <button type="button" key={category} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
        </nav>}
        {visibleProjects.length > 0
          ? <div className="project-grid phase-project-grid" aria-live="polite">{visibleProjects.map((project) => <ProjectCard key={project.id || project.slug} project={project} />)}</div>
          : <VerifiedEmptyState title="Project information is being prepared">Verified project descriptions, photographs, and technical documentation have not been supplied yet.</VerifiedEmptyState>}
        <nav className="contextual-navigation" aria-label="Explore related pages"><p>Continue exploring</p><Link to="/engineering-lab">Interactive Engineering Lab</Link><Link to="/about">About Me</Link><Link to="/skills">Skills</Link></nav>
      </div>
    </div>
  )
}
