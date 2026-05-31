import { useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { Github, ExternalLink, Calendar, Users, Clock, ChevronLeft, ChevronRight, Star, FileText } from 'lucide-react'
import projects from '../data/projects.json'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/ProgressBar'
import ProjectGallery from '../components/ProjectGallery'
import DocumentModal from '../components/ui/DocumentModal'
import useScrollAnimation from '../hooks/useScrollAnimation'

const Section = ({ title, children }) => {
  const { ref, inView } = useScrollAnimation()
  return (
    <div
      ref={ref}
      className={`space-y-3 transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
      {children}
    </div>
  )
}

const STATUS_STYLE = {
  terminé: 'text-green-400 bg-green-400/10',
  'en cours': 'text-yellow-400 bg-yellow-400/10',
  pausé: 'text-red-400 bg-red-400/10',
}

const CONTEXT_STYLE = {
  client:  'bg-green-500/15 text-green-400 border border-green-500/30',
  stage:   'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30',
  epitech: 'bg-accent-purple/15 text-accent-purple border border-accent-purple/30',
  bts:     'bg-blue-500/15 text-blue-400 border border-blue-500/30',
}
const CONTEXT_LABEL = { client: 'Projet client', stage: 'Stage', epitech: 'Epitech', bts: 'BTS SIO' }

const asset = (path) => import.meta.env.BASE_URL + path

const ProjectDetail = () => {
  const { slug } = useParams()
  const [docSrc, setDocSrc] = useState(null)
  const project = projects.find((p) => p.slug === slug)

  if (!project) return <Navigate to="/404" replace />

  const idx = projects.indexOf(project)
  const prev = projects[idx - 1] ?? null
  const next = projects[idx + 1] ?? null
  const statusStyle = STATUS_STYLE[project.status] ?? 'text-text-muted bg-bg-card'
  const screenshots = (project.screenshots ?? []).map(asset)

  return (
    <>
    <main className="max-w-3xl mx-auto px-6 pt-32 pb-20">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm mb-10 transition-colors group"
      >
        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Retour aux projets
      </Link>

      {/* Hero section */}
      <div className="mb-10 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusStyle}`}>
            {project.status}
          </span>
          {project.context && (
            <span className={`text-xs font-medium px-3 py-1 rounded-full ${CONTEXT_STYLE[project.context]}`}>
              {CONTEXT_LABEL[project.context]}
            </span>
          )}
          <span className="text-text-muted text-sm">{project.date}</span>
        </div>

        <h1 className="text-4xl font-extrabold gradient-text">{project.title}</h1>
        <p className="text-text-secondary text-lg">{project.catchphrase}</p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-text-muted pt-2">
          <span className="flex items-center gap-1.5"><Clock size={14} aria-hidden="true" /> {project.duration}</span>
          <span className="flex items-center gap-1.5">
            <Users size={14} aria-hidden="true" /> {project.team} personne{project.team > 1 ? 's' : ''}
          </span>
          <span className="flex items-center gap-1.5"><Calendar size={14} aria-hidden="true" /> {project.date}</span>
        </div>

        <div className="flex gap-3 pt-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              <Button variant="primary" size="sm">
                <Github size={15} /> GitHub
              </Button>
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              <Button variant="secondary" size="sm">
                <ExternalLink size={15} /> Demo
              </Button>
            </a>
          )}
          {project.pdf && (
            <Button variant="secondary" size="sm" onClick={() => setDocSrc(asset(project.pdf))}>
              <FileText size={15} /> Voir le document
            </Button>
          )}
          {project.pdfExtra && (
            <Button variant="secondary" size="sm" onClick={() => setDocSrc(asset(project.pdfExtra))}>
              <FileText size={15} /> Classe UML
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-10">
        <Section title="Description">
          <p className="text-text-secondary leading-relaxed">
            {project.descriptionLong ?? project.description}
          </p>
        </Section>

        {screenshots.length > 0 && (
          <Section title="Galerie">
            <ProjectGallery images={screenshots} projectTitle={project.title} />
          </Section>
        )}

        {project.approach && (
          <Section title="Approche technique">
            <p className="text-text-secondary leading-relaxed">{project.approach}</p>
          </Section>
        )}

        {project.highlights?.length > 0 && (
          <Section title="Points forts">
            <ul className="space-y-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-text-secondary">
                  <span className="text-accent-purple mt-0.5" aria-hidden="true">▸</span> {h}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {project.learned?.length > 0 && (
          <Section title="Ce que j'ai appris">
            <ul className="space-y-2">
              {project.learned.map((l, i) => (
                <li key={i} className="flex items-start gap-2 text-text-secondary">
                  <span className="text-accent-cyan mt-0.5" aria-hidden="true">▸</span> {l}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {project.demonstrates?.length > 0 && (
          <Section title="Ce que ce projet démontre">
            <ul className="space-y-2">
              {project.demonstrates.map((d, i) => (
                <li key={i} className="flex items-start gap-2 text-text-secondary">
                  <span className="text-accent-purple mt-0.5" aria-hidden="true">▸</span> {d}
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section title="Métriques">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-text-secondary mb-2">Difficulté</p>
              <div className="flex gap-1" aria-label={`Difficulté : ${project.difficulty} sur 5`}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    size={18}
                    aria-hidden="true"
                    className={i < project.difficulty ? 'text-accent-purple fill-accent-purple' : 'text-text-muted'}
                  />
                ))}
              </div>
            </div>
            <ProgressBar label="Maîtrise" value={project.mastery} />
          </div>
        </Section>
      </div>

      {/* Prev / Next navigation */}
      <div className="flex justify-between mt-16 pt-8 border-t border-white/5">
        {prev ? (
          <Link
            to={`/projects/${prev.slug}`}
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm group"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <div>
              <p className="text-text-muted text-xs">Précédent</p>
              <p className="font-medium">{prev.title}</p>
            </div>
          </Link>
        ) : <div />}
        {next ? (
          <Link
            to={`/projects/${next.slug}`}
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm text-right group"
          >
            <div>
              <p className="text-text-muted text-xs">Suivant</p>
              <p className="font-medium">{next.title}</p>
            </div>
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : <div />}
      </div>
    </main>

    <DocumentModal
      src={docSrc}
      title={project.title}
      onClose={() => setDocSrc(null)}
    />
    </>
  )
}

export default ProjectDetail
