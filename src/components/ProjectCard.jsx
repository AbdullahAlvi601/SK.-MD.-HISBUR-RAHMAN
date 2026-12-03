import { Cpu, Sun, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

const motifIcons = { coil: Zap, board: Cpu, panel: Sun }

function ProjectThumbnail({ motif, slot }) {
  return (
    <div className={`project-thumbnail motif-${motif}`} aria-hidden="true">
      <span className="thumbnail-label">Visual<br />placeholder</span>
      <svg viewBox="0 0 180 180">
        <g className="thumbnail-grid"><path d="M0 45h180M0 90h180M0 135h180M45 0v180M90 0v180M135 0v180" /></g>
        {motif === 'coil' && <g className="motif-drawing"><rect x="34" y="49" width="112" height="83" rx="8" /><circle cx="90" cy="89" r="29" /><circle cx="90" cy="89" r="19" /><path d="M61 89c0-15 13-27 29-27s29 12 29 27-13 27-29 27-29-12-29-27zm8 0c0-11 9-19 21-19s21 8 21 19-9 19-21 19-21-8-21-19z" /><path d="M44 139h92" /></g>}
        {motif === 'board' && <g className="motif-drawing"><rect x="34" y="35" width="112" height="110" rx="10" /><rect x="70" y="67" width="40" height="40" rx="5" /><path d="M79 58v-13m13 13V45m13 13V45m-26 65v14m13-14v14m13-14v14M60 77H47m13 14H47m13 14H47m73-28h13m-13 14h13m-13 14h13" /></g>}
        {motif === 'panel' && <g className="motif-drawing"><path d="m45 73 84-19 15 52-84 20z" /><path d="m58 70 15 52m14-55 15 52m14-58 15 52M49 88l84-19m-77 40 84-19M87 42V28m-9 9 9-9 9 9" /></g>}
        <text className="thumbnail-index" x="145" y="166">{slot}</text>
      </svg>
    </div>
  )
}

export default function ProjectCard({ project }) {
  const Icon = motifIcons[project.motif] || Zap
  const isPlaceholder = Boolean(project.isPlaceholder)
  const projectPath = `/projects/${project.slug || project.id}`
  return (
    <Link className="project-card" to={projectPath}>
      {project.image
        ? <img className="project-thumbnail project-photo" src={project.image} alt={project.imageAlt || ''} />
        : <ProjectThumbnail motif={project.motif} slot={project.slot || '—'} />}
      <div className="project-card-copy">
        <span className="project-icon"><Icon aria-hidden="true" size={25} strokeWidth={1.7} /></span>
        <span className="project-category">{isPlaceholder ? 'Development placeholder' : (project.category || 'Engineering project')}</span>
        <h3>{project.title || 'Project information pending'}</h3>
        <p>{project.description || 'Verified project details will appear here when provided.'}</p>
        <span className="project-link">
          <span>Details</span><span className="project-link-mark" aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  )
}
