import { useState } from 'react'
import projects from '../data/projects.json'
import ProjectCard from '../components/ProjectCard'
import Badge from '../components/ui/Badge'
import SectionTitle from '../components/ui/SectionTitle'

const allTechs = [...new Set(projects.flatMap((p) => p.technologies))].sort()

const Projects = () => {
  const [active, setActive] = useState(null)

  const filtered = active ? projects.filter((p) => p.technologies.includes(active)) : projects
  const toggle = (tech) => setActive((t) => (t === tech ? null : tech))

  return (
    <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">
      <SectionTitle eyebrow="Portfolio" title="Mes projets" className="mb-10" />

      <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filtres par technologie">
        {allTechs.map((tech) => (
          <Badge key={tech} active={active === tech} onClick={() => toggle(tech)}>
            {tech}
          </Badge>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-text-muted py-20">Aucun projet pour ce filtre.</p>
      )}
    </main>
  )
}

export default Projects
