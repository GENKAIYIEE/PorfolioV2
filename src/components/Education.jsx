import { educationData } from '../data/portfolioData'
import { HiAcademicCap, HiLocationMarker, HiCalendar, HiExternalLink, HiCheckCircle } from 'react-icons/hi'

export default function Education() {
  return (
    <section id="education" className="py-16 md:py-24 border-t border-glass-border bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="section-title">Education</h2>
          <p className="text-text-secondary mt-3 text-sm md:text-base leading-relaxed">
            Academic foundation in Information Technology and applied software engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationData.map((item) => (
            <article
              key={item.id}
              className={`surface-card rounded-xl p-6 flex flex-col justify-between ${
                item.featured ? 'border-blue-primary/40' : ''
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-medium text-blue-light block mb-1">
                      {item.level}
                    </span>
                    <h3
                      className="text-lg md:text-xl font-bold text-text-primary leading-snug"
                      style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    >
                      {item.school}
                    </h3>
                  </div>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 flex items-center justify-center rounded-lg bg-bg-primary border border-glass-border text-text-secondary hover:text-blue-light hover:border-blue-primary/50 transition-colors duration-150 shrink-0"
                      aria-label={`Visit ${item.school} page`}
                    >
                      <HiExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <p className="flex items-center gap-2 text-sm text-text-primary font-medium mb-4">
                  <HiAcademicCap className="w-4 h-4 text-blue-light shrink-0" aria-hidden="true" />
                  <span>{item.degree}</span>
                </p>

                <div className="flex flex-wrap gap-x-5 gap-y-2 mb-5 pb-4 border-b border-glass-border">
                  <span className="flex items-center gap-1.5 text-xs text-text-secondary font-mono">
                    <HiCalendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.period}</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-text-secondary">
                    <HiLocationMarker className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>

                <ul className="space-y-2">
                  {item.highlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-text-secondary leading-relaxed"
                    >
                      <HiCheckCircle className="w-4 h-4 text-blue-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
