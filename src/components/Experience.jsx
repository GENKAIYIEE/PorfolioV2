import { experiences } from '../data/portfolioData'
import { HiExternalLink } from 'react-icons/hi'

export default function Experience() {
  return (
    <section id="experience" className="py-16 md:py-24 border-t border-glass-border bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="section-title">Experience</h2>
          <p className="text-text-secondary mt-3 text-sm md:text-base leading-relaxed">
            Roles and institutional engagements across government agencies, campus operations, and
            applied software engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((item) => (
            <article key={item.id} className="surface-card rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono text-blue-light font-medium">
                    {item.period}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-bg-primary border border-glass-border text-text-secondary">
                    {item.type}
                  </span>
                </div>

                <h3
                  className="text-lg md:text-xl font-bold text-text-primary mb-1"
                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-blue-light mb-3">{item.organization}</p>

                <p className="text-sm text-text-secondary leading-relaxed mb-4">{item.summary}</p>

                <ul className="space-y-2 mb-5">
                  {item.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="text-sm text-text-secondary leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="text-blue-primary mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-primary shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {item.links && item.links.length > 0 && (
                <div className="pt-4 border-t border-glass-border flex flex-wrap gap-2.5">
                  {item.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-bg-primary border border-glass-border text-text-primary hover:border-blue-primary/50 hover:text-blue-light transition-colors duration-150"
                    >
                      <span>{link.label}</span>
                      <HiExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
