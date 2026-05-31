import { Github, Linkedin, Mail } from 'lucide-react'

const socials = [
  { href: 'mailto:luc.moutanin@gmail.com', icon: Mail, label: 'Email' },
  { href: 'https://github.com/lmoutanin', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/luc-moutanin-78587621a/', icon: Linkedin, label: 'LinkedIn' },
]

const Footer = () => (
  <footer className="border-t border-white/5 py-10 mt-20">
    <div className="max-w-5xl mx-auto px-6 flex flex-col items-center gap-6">
      <div className="flex gap-4">
        {socials.map(({ href, icon: Icon, label }) => (
          <a
            key={href}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noreferrer"
            aria-label={label}
            className="w-10 h-10 rounded-lg bg-bg-card border border-white/10 flex items-center justify-center text-text-secondary hover:text-accent-purple hover:border-accent-purple/40 hover:shadow-glow transition-all duration-300"
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
      <p className="text-text-muted text-sm">© 2025 Luc Moutanin</p>
    </div>
  </footer>
)

export default Footer
