import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { portfolio } from '../data/portfolio.js'
import { projectPlaceholders } from '../data/projectPlaceholders.js'
import ProjectCard from './ProjectCard.jsx'
import VerifiedEmptyState from './VerifiedEmptyState.jsx'

export default function FeaturedProjects() {
  const hasProjects = portfolio.projects.length > 0
  const projects = hasProjects ? portfolio.projects.slice(0, 3) : (import.meta.env.DEV ? projectPlaceholders : [])

  return (
    <section id="featured-projects" className="featured-projects" aria-labelledby="featured-title" data-circuit-zone>
      <div className="section-heading">
        <span className="section-rule" aria-hidden="true" />
        <div className="featured-heading-title"><span className="featured-section-index">01 · SELECTED WORK</span><h2 id="featured-title">Featured Projects</h2></div>
        <span className="section-rule section-rule-long" aria-hidden="true" />
      </div>
      {!hasProjects && import.meta.env.DEV && <p className="placeholder-note">Development preview cards only; no project claims are included.</p>}
      {projects.length > 0
        ? <div className="project-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        : <VerifiedEmptyState title="Verified projects are not available yet">Project details will be added when confirmed materials are provided.</VerifiedEmptyState>}
      <Link className="all-projects-link" to="/projects">View all projects <ArrowUpRight aria-hidden="true" size={17} /></Link>
    </section>
  )
}
