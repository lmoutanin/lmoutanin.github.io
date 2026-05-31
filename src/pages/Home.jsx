import { useState } from 'react'
import { Link } from 'react-router-dom'
import Avatar from '../components/ui/Avatar'
import Button from '../components/ui/Button'
import ProjectCard from '../components/ProjectCard'
import DocumentModal from '../components/ui/DocumentModal'
import useTypewriter from '../hooks/useTypewriter'
import useScrollAnimation from '../hooks/useScrollAnimation'
import projects from '../data/projects.json'

const ROLES = ['Développeur Web', 'Étudiant Epitech', 'Passionné de code', 'Dev Mobile']

const Home = () => {
  const role = useTypewriter(ROLES, 80, 2200)
  const { ref: heroRef, inView: heroVisible } = useScrollAnimation(0.05)
  const [cvOpen, setCvOpen] = useState(false)

  return (
    <>
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center grid-bg overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent-cyan/10 rounded-full blur-3xl pointer-events-none" />

        <div
          ref={heroRef}
          className={`max-w-5xl mx-auto px-6 pt-24 pb-20 w-full transition-all duration-700 ${
            heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg-card border border-white/10 text-text-secondary text-sm">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
                Disponible pour une alternance
              </div>

              <h1 className="text-5xl md:text-6xl font-extrabold">
                <span className="text-text-primary">Luc </span>
                <span className="gradient-text">Moutanin</span>
              </h1>

              <div className="h-8 flex items-center" aria-live="polite" aria-label={`Rôle actuel : ${role}`}>
                <p className="text-xl text-text-secondary font-medium">
                  {role}
                  <span className="animate-pulse text-accent-purple" aria-hidden="true">|</span>
                </p>
              </div>

              <p className="text-text-secondary leading-relaxed max-w-xl">
                Étudiant à Epitech après un BTS SIO SLAM, je transforme des idées en
                applications web et mobiles. Passionné par le code propre et les nouvelles technologies.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/projects">
                  <Button variant="primary" size="lg">Mes projets</Button>
                </Link>
                <Button variant="secondary" size="lg" onClick={() => setCvOpen(true)}>
                  Voir mon CV
                </Button>
              </div>
            </div>

            <Avatar
              initials="LM"
              image={import.meta.env.BASE_URL + 'assets/profile/photo-profil.svg'}
              alt="Luc Moutanin"
              size="xl"
            />
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-accent-purple text-sm font-medium mb-2 uppercase tracking-widest">Portfolio</p>
            <h2 className="text-3xl font-bold gradient-text">Mes réalisations</h2>
          </div>
          <Link to="/projects" className="text-text-secondary hover:text-text-primary text-sm transition-colors">
            Voir tout →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>
    </main>

    <DocumentModal
      src={cvOpen ? import.meta.env.BASE_URL + 'cv.pdf' : null}
      title="CV — Luc Moutanin"
      onClose={() => setCvOpen(false)}
    />
    </>
  )
}

export default Home
