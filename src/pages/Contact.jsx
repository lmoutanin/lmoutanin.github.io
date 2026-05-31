import { useState } from 'react'
import { Mail, Github, Linkedin, Globe, Send } from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Textarea from '../components/ui/Textarea'
import Card from '../components/ui/Card'
import SectionTitle from '../components/ui/SectionTitle'

const SOCIALS = [
  { label: 'Email', value: 'luc.moutanin@gmail.com', href: 'mailto:luc.moutanin@gmail.com', icon: Mail },
  { label: 'GitHub', value: 'github.com/lmoutanin', href: 'https://github.com/lmoutanin', icon: Github },
  { label: 'LinkedIn', value: 'luc-moutanin', href: 'https://www.linkedin.com/in/luc-moutanin-78587621a/', icon: Linkedin },
]

const Contact = () => {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = new FormData(e.target)
    const subject = encodeURIComponent(`Contact portfolio – ${form.get('name')}`)
    const body = encodeURIComponent(form.get('message'))
    window.open(`mailto:luc.moutanin@gmail.com?subject=${subject}&body=${body}`)
    setSent(true)
  }

  return (
    <main className="max-w-5xl mx-auto px-6 pt-32 pb-20">
      <SectionTitle eyebrow="Contact" title="Me contacter" />

      <div className="grid md:grid-cols-2 gap-10">
        <Card>
          {sent ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-4xl" aria-hidden="true">✓</p>
              <p className="text-text-primary font-semibold">Votre client email s'est ouvert.</p>
              <button
                onClick={() => setSent(false)}
                className="text-accent-purple text-sm hover:text-accent-cyan transition-colors mt-2"
              >
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <Input id="name" name="name" label="Nom" placeholder="Votre nom" required />
              <Input id="email" name="email" type="email" label="Email" placeholder="votre@email.com" required />
              <Textarea id="message" name="message" label="Message" placeholder="Votre message..." required />
              <Button type="submit" variant="primary" className="w-full justify-center">
                <Send size={16} aria-hidden="true" /> Envoyer
              </Button>
            </form>
          )}
        </Card>

        <div className="space-y-4">
          <p className="text-text-secondary leading-relaxed">
            N'hésitez pas à me contacter pour toute opportunité d'alternance, collaboration ou échange.
          </p>
          <div className="space-y-3 pt-2">
            {SOCIALS.map(({ label, value, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-bg-card border border-white/10 hover:border-accent-purple/40 hover:shadow-glow transition-all duration-300 group"
                aria-label={`${label} : ${value}`}
              >
                <div className="w-10 h-10 rounded-lg bg-bg-secondary flex items-center justify-center text-text-secondary group-hover:text-accent-purple transition-colors">
                  <Icon size={18} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-text-muted">{label}</p>
                  <p className="text-text-secondary text-sm group-hover:text-text-primary transition-colors">{value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default Contact
