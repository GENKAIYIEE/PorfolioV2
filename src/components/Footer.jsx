import { personalInfo } from '../data/portfolioData'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiMail, HiArrowUp } from 'react-icons/hi'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const socials = [
    { icon: FaGithub, href: personalInfo.socialLinks.github, label: 'GitHub' },
    { icon: FaLinkedin, href: personalInfo.socialLinks.linkedin, label: 'LinkedIn' },
    { icon: HiMail, href: personalInfo.socialLinks.email, label: 'Email' },
  ]

  return (
    <footer className="border-t border-glass-border bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-text-secondary">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('mailto') ? '_self' : '_blank'}
              rel="noopener noreferrer"
              aria-label={social.label}
              className="w-9 h-9 rounded-lg bg-bg-secondary border border-glass-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-blue-primary/50 transition-colors duration-150"
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}

          <button
            onClick={scrollToTop}
            className="ml-2 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-bg-secondary border border-glass-border text-xs font-medium text-text-secondary hover:text-text-primary hover:border-blue-primary/50 transition-colors duration-150"
            aria-label="Back to top"
          >
            <span>Top</span>
            <HiArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
