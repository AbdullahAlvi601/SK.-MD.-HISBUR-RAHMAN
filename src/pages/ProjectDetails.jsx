import { Link, useParams } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import VerifiedEmptyState from '../components/VerifiedEmptyState.jsx'
import { portfolio } from '../data/portfolio.js'
import { projectPlaceholders } from '../data/projectPlaceholders.js'
import { usePageMeta } from '../hooks/usePageMeta.js'
import './phase-four.css'

function ProjectSection({ title, children }) {
  if (!children || (Array.isArray(children) && children.length === 0)) return null
  return <section className="case-study-section"><h2>{title}</h2>{children}</section>
}

export default function ProjectDetails() {
  const { projectId } = useParams()
  const verifiedProjects = portfolio.projects
  const project = verifiedProjects.find((item) => item.id === projectId || item.slug === projectId)
  const preview = import.meta.env.DEV ? projectPlaceholders.find((item) => item.id === projectId) : null
  const current = project || preview
  usePageMeta(current?.title || 'Project not found', current?.description || 'The requested project could not be found.')

  if (!current) return (
    <div className="portfolio-page phase-four-page"><div className="page-width project-not-found">
      <PageHeading eyebrow="Case study" title="Project not found">This project does not match a published case study.</PageHeading>
      <Link className="phase-text-link" to="/projects">Back to Projects</Link>
    </div></div>
  )

  if (current.isPlaceholder) return (
    <div className="portfolio-page phase-four-page"><div className="page-width project-case-study">
      <Link className="phase-back-link" to="/projects">← Back to Projects</Link>
      <PageHeading eyebrow="Development preview · not a project claim" title={current.title}>{current.description}</PageHeading>
      <VerifiedEmptyState title="Case study content awaits verified materials">This development-only card demonstrates the future case study layout. No project work, components, results, or experience are being represented.</VerifiedEmptyState>
    </div></div>
  )

  const gallery = current.images || []
  const sections = [
    ['Overview', current.detailedDescription], ['Problem', current.problemStatement], ['Objective', current.objective],
    ['Engineering methodology', current.methodology], ['System architecture', current.systemArchitecture],
    ['Implementation', current.implementation], ['Results', current.results], ['Challenges', current.challenges], ['Lessons learned', current.lessonsLearned],
  ]
  return (
    <div className="portfolio-page phase-four-page"><article className="page-width project-case-study">
      <Link className="phase-back-link" to="/projects">← Back to Projects</Link>
      <PageHeading eyebrow={current.category || 'Engineering case study'} title={current.title}>{current.detailedDescription || current.description}</PageHeading>
      {current.image && <figure className="case-study-cover"><img src={current.image} alt={current.imageAlt || `${current.title} project`} /></figure>}
      {sections.map(([title, content]) => <ProjectSection key={title} title={title}>{content && <p>{content}</p>}</ProjectSection>)}
      {(current.hardwareComponents?.length || current.softwareTools?.length) > 0 && <ProjectSection title="Components and tools"><div className="case-study-columns">{current.hardwareComponents?.length > 0 && <div><h3>Hardware</h3><ul>{current.hardwareComponents.map((item) => <li key={item}>{item}</li>)}</ul></div>}{current.softwareTools?.length > 0 && <div><h3>Software &amp; tools</h3><ul>{current.softwareTools.map((item) => <li key={item}>{item}</li>)}</ul></div>}</div></ProjectSection>}
      {current.circuitDiagrams?.length > 0 && <ProjectSection title="Circuit diagrams"><div className="case-study-gallery">{current.circuitDiagrams.map((image) => <img key={image.src} src={image.src} alt={image.alt || 'Circuit diagram'} />)}</div></ProjectSection>}
      {gallery.length > 0 && <ProjectSection title="Project gallery"><div className="case-study-gallery">{gallery.map((image) => <img key={image.src} src={image.src} alt={image.alt || `${current.title} project view`} />)}</div></ProjectSection>}
      {(current.githubUrl || current.liveUrl || current.documentationUrl) && <div className="project-resource-links">{current.githubUrl && <a href={current.githubUrl} target="_blank" rel="noreferrer">GitHub</a>}{current.liveUrl && <a href={current.liveUrl} target="_blank" rel="noreferrer">Live project</a>}{current.documentationUrl && <a href={current.documentationUrl} target="_blank" rel="noreferrer">Documentation</a>}</div>}
      <ProjectNavigation projects={verifiedProjects} project={project} />
    </article></div>
  )
}

function ProjectNavigation({ projects, project }) {
  if (projects.length < 2) return null
  const index = projects.indexOf(project)
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  return <nav className="case-study-navigation" aria-label="Other project case studies"><Link to={`/projects/${previous.slug || previous.id}`}>← {previous.title}</Link><Link to={`/projects/${next.slug || next.id}`}>{next.title} →</Link></nav>
}
