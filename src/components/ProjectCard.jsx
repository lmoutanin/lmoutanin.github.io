import { Link } from 'react-router-dom'
import { Github, ExternalLink } from 'lucide-react'
import Badge from './ui/Badge'
import Card from './ui/Card'

const CONTEXT_STYLE = {
  epitech: 'bg-accent-purple/15 text-accent-purple border border-accent-purple/30',
  bts:     'bg-blue-500/15 text-blue-400 border border-blue-500/30',
}
const CONTEXT_LABEL = { epitech: 'Epitech', bts: 'BTS SIO' }

const ContextBadge = ({ context }) => {
  const style = CONTEXT_STYLE[context]
  if (!style) return null
  return (
    <span className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${style}`}>
      {CONTEXT_LABEL[context]}
    </span>
  )
}

/**
 * @param {{ project: import('../data/projects.json')[0] }} props
 */
const ProjectCard = ({ project }) => (
  <Card className="flex flex-col gap-4 group">
    {project.thumbnail ? (
      <img
        src={import.meta.env.BASE_URL + project.thumbnail}
        alt={project.title}
        className="w-full h-40 object-cover rounded-lg"
      />
    ) : (
      <div className="w-full h-40 rounded-lg bg-gradient-to-br from-accent-purple/20 to-accent-cyan/20 flex items-center justify-center">
        <span className="text-3xl font-bold gradient-text">{project.title[0]}</span>
      </div>
    )}

    <div className="flex-1 flex flex-col gap-3">
      <div>
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-text-primary group-hover:gradient-text transition-all duration-300">
            {project.title}
          </h3>
          {project.context && <ContextBadge context={project.context} />}
        </div>
        <p className="text-text-secondary text-sm line-clamp-2">{project.catchphrase}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 3).map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
        {project.technologies.length > 3 && (
          <Badge>+{project.technologies.length - 3}</Badge>
        )}
      </div>
    </div>

    <div className="flex items-center justify-between pt-2 border-t border-white/5">
      <Link
        to={`/projects/${project.slug}`}
        className="text-sm text-accent-purple hover:text-accent-cyan transition-colors font-medium"
      >
        Voir le projet →
      </Link>
      <div className="flex gap-2">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`GitHub – ${project.title}`}
            className="text-text-muted hover:text-text-primary transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <Github size={16} />
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            aria-label={`Demo – ${project.title}`}
            className="text-text-muted hover:text-text-primary transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink size={16} />
          </a>
        )}
      </div>
    </div>
  </Card>
)

export default ProjectCard
