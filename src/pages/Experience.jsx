import { useState } from 'react'
import { BookOpen, Briefcase, Award, ExternalLink } from 'lucide-react'
import experience from '../data/experience'
import { certifications } from '../data/certifications'
import SectionTitle from '../components/ui/SectionTitle'
import TimelineItem from '../components/TimelineItem'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import DocumentModal from '../components/ui/DocumentModal'

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']

const formatDate = (ym) => {
  const [year, month] = ym.split('-')
  const label = MONTHS[Number(month) - 1]
  return `${label ? label.charAt(0).toUpperCase() + label.slice(1) : ''} ${year}`.trim()
}

const Experience = () => {
  const [doc, setDoc] = useState(null)

  return (
    <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">
      <SectionTitle eyebrow="Parcours" title="Mon parcours" />
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <div className="flex items-center gap-2 mb-8">
            <BookOpen size={20} className="text-accent-purple" aria-hidden="true" />
            <h2 className="text-xl font-semibold text-text-primary">Formation</h2>
          </div>
          {experience.education.map((item, i) => (
            <TimelineItem key={item.id} item={item} isLast={i === experience.education.length - 1} />
          ))}
        </div>
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Briefcase size={20} className="text-accent-cyan" aria-hidden="true" />
            <h2 className="text-xl font-semibold text-text-primary">Expériences</h2>
          </div>
          {experience.professional.map((item, i) => (
            <TimelineItem key={item.id} item={item} isLast={i === experience.professional.length - 1} />
          ))}
        </div>
      </div>

      <section className="mt-20">
        <div className="flex items-center gap-2 mb-8">
          <Award size={20} className="text-accent-purple" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-text-primary">Certifications</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <Card key={cert.id} className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-text-primary leading-snug">{cert.name}</h3>
                <Badge active className="shrink-0">{cert.issuer}</Badge>
              </div>
              <p className="text-text-muted text-sm">{formatDate(cert.date)}</p>
              {cert.link && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-auto self-start"
                  onClick={() => setDoc({ src: import.meta.env.BASE_URL + cert.link, title: `${cert.name} — ${cert.issuer}` })}
                  aria-label={`Voir le certificat ${cert.name}`}
                >
                  <ExternalLink size={15} /> Voir le certificat
                </Button>
              )}
            </Card>
          ))}
        </div>
      </section>

      <DocumentModal
        src={doc?.src ?? null}
        title={doc?.title ?? ''}
        onClose={() => setDoc(null)}
      />
    </main>
  )
}

export default Experience
