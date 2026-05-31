import { Plane, Tv, Dumbbell, Palette, Cpu, Lightbulb } from 'lucide-react'
import Avatar from '../components/ui/Avatar'
import Badge from '../components/ui/Badge'
import SectionTitle from '../components/ui/SectionTitle'
import useScrollAnimation from '../hooks/useScrollAnimation'

const TECH_STACK = [
  'PHP', 'Python', 'JavaScript', 'TypeScript', 'Kotlin', 'Java', 'Rust',
  'Symfony', 'React', 'Next.js', 'Express', 'Jetpack Compose',
  'Docker', 'Jenkins', 'PostgreSQL', 'MongoDB', 'Git',
]

const INTERESTS = [
  { icon: Plane,    label: 'Voyages',              desc: 'Explorer de nouvelles cultures et destinations' },
  { icon: Tv,       label: 'Séries & Manga',       desc: 'Fan de récits à univers riches et bien construits' },
  { icon: Dumbbell, label: 'Sport',                desc: 'Activité physique régulière pour rester en forme' },
  { icon: Lightbulb,label: 'Entrepreneuriat',      desc: 'Construire des produits, créer de la valeur' },
  { icon: Palette,  label: 'Création',             desc: 'Design, UI, projets personnels from scratch' },
  { icon: Cpu,      label: 'Nouvelles technologies', desc: 'Veille tech, open source, nouveaux langages' },
]

const About = () => {
  const { ref, inView } = useScrollAnimation()

  return (
    <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">
      <SectionTitle eyebrow="À propos" title="Qui suis-je ?" centered />

      <div className="grid md:grid-cols-3 gap-10">
        <div className="flex flex-col items-center gap-4 md:items-start">
          <Avatar
            initials="LM"
            image={import.meta.env.BASE_URL + 'assets/profile/photo-profil.svg'}
            alt="Luc Moutanin"
            size="xl"
          />
          <div className="space-y-1 text-center md:text-left">
            <p className="font-semibold text-text-primary text-lg">Luc Moutanin</p>
            <p className="text-text-secondary text-sm">Étudiant Epitech · Pré-MSc</p>
            <p className="text-text-muted text-sm">La Réunion</p>
          </div>
          <div className="w-full space-y-0 text-sm mt-4">
            {[
              { label: 'Spécialité', value: 'Dev. Informatique' },
              { label: 'Formation', value: 'BTS SIO SLAM' },
              { label: 'GitHub', value: 'lmoutanin', href: 'https://github.com/lmoutanin' },
            ].map(({ label, value, href }) => (
              <div key={label} className="flex justify-between py-2 border-b border-white/5">
                <span className="text-text-muted">{label}</span>
                {href ? (
                  <a href={href} target="_blank" rel="noreferrer" className="text-accent-purple hover:text-accent-cyan transition-colors">
                    {value}
                  </a>
                ) : (
                  <span className="text-text-secondary">{value}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 space-y-8">
          <div
            ref={ref}
            className={`space-y-4 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          >
            <h2 className="text-xl font-semibold text-text-primary">Mon parcours</h2>
            <p className="text-text-secondary leading-relaxed">
              Je ne suis pas arrivé à Epitech par le chemin le plus court. Bac Pro Systèmes
              Numériques, BTS SIO SLAM, puis Epitech : j'ai construit ma formation bloc par bloc,
              en choisissant à chaque étape ce qui m'apprendrait le plus. Cette progression m'a
              donné quelque chose que beaucoup n'ont pas à mon niveau — un bagage technique large
              et une vraie compréhension des couches basses avant d'apprendre les abstractions.
              Mon goût pour les voyages et les nouvelles cultures m'a aussi mené jusqu'à Malte
              pour un stage en environnement anglophone, une expérience qui a autant forgé mon
              adaptabilité que mes compétences.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Techniquement, je suis à l'aise sur des terrains très différents : j'ai conçu un
              moteur de jeu en Java avec IA et système de combat, écrit un backend haute performance
              en Rust (Axum + Tokio, WebSocket temps réel), développé une app Android en Kotlin,
              mis en place une infra Docker multi-services et une CI/CD Jenkins 100% déclarative.
              Ce n'est pas de la collection de technologies — c'est la capacité à comprendre un
              problème, choisir la bonne approche, et le livrer. Comme en sport, ce qui compte
              c'est pas de connaître les règles, c'est de savoir les appliquer sous pression.
            </p>
            <p className="text-text-secondary leading-relaxed">
              En dehors du code, je suis quelqu'un qui aime créer — que ce soit un projet, une
              idée, un design. Les séries et mangas m'ont appris à apprécier les récits bien
              construits, et j'essaie d'apporter ce même soin à ce que je fais. Je cherche une
              alternance où je peux contribuer vraiment, progresser vite, et travailler avec des
              gens qui prennent leur métier au sérieux.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-text-primary">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-text-primary">Centres d'intérêt</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {INTERESTS.map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-start gap-3 p-3 rounded-xl bg-bg-card border border-white/5">
                  <div className="w-8 h-8 rounded-lg bg-bg-secondary flex items-center justify-center text-accent-purple shrink-0 mt-0.5">
                    <Icon size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-text-primary text-sm font-medium">{label}</p>
                    <p className="text-text-muted text-xs leading-relaxed mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default About
