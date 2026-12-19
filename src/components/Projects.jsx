import { useState } from 'react'
import { projects } from '../data/portfolioData'
import { HiOutlineExternalLink, HiOutlineGlobeAlt, HiOutlineServer } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'

function ProjectCard({ project }) {
  return (
    <article className="surface-card rounded-xl overflow-hidden flex flex-col h-full">
      <div className="relative aspect-[16/9] bg-bg-primary border-b border-glass-border overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col justify-between p-5 bg-bg-primary">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-bg-secondary border border-glass-border text-text-secondary">
                {project.domain}
              </span>
              <span className="text-[11px] font-mono text-text-secondary/80">
                Login preview pending
              </span>
            </div>
            <div>
              <p
                className="text-base font-semibold text-text-primary mb-1"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {project.title}
              </p>
              {project.liveUrl && (
                <p className="text-xs font-mono text-blue-light truncate">
                  {project.liveUrl.replace(/^https?:\/\//, '')}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className="text-xs font-medium text-blue-light block mb-1">
              {project.domain}
            </span>
            <h3
              className="text-lg font-bold text-text-primary leading-snug"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-bg-primary border border-glass-border text-text-secondary hover:text-text-primary hover:border-blue-primary/50 transition-colors duration-150"
              >
                <FaGithub className="w-4 h-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live application`}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-bg-primary border border-glass-border text-text-secondary hover:text-blue-light hover:border-blue-primary/50 transition-colors duration-150"
              >
                <HiOutlineExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed mb-4">{project.problem}</p>

        <div className="mb-4">
          <p className="text-xs font-semibold text-text-primary mb-1.5">Role &amp; Key Features</p>
          <p className="text-xs text-text-secondary leading-relaxed mb-2">{project.role}</p>
          <ul className="space-y-1">
            {project.features.map((feature, idx) => (
              <li
                key={idx}
                className="text-xs text-text-secondary leading-relaxed flex items-start gap-2"
              >
                <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-primary shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-4 border-t border-glass-border flex flex-col gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-bg-primary border border-glass-border text-text-secondary"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-light hover:text-text-primary transition-colors duration-150"
              >
                <HiOutlineGlobeAlt className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Visit Live System</span>
                <HiOutlineExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary">
                <HiOutlineServer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{project.deploymentLabel || 'Internal Deployment'}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')

  const institutionalCount = projects.filter((p) => p.category === 'Institutional').length
  const webSystemsCount = projects.filter((p) => p.category === 'Web Systems').length

  const categories = [
    { id: 'All', label: `All Systems (${projects.length})` },
    { id: 'Institutional', label: `Government & Campus (${institutionalCount})` },
    { id: 'Web Systems', label: `Web Systems (${webSystemsCount})` },
  ]

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="py-16 md:py-24 border-t border-glass-border bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="section-title">Systems &amp; Projects</h2>
            <p className="text-text-secondary mt-3 text-sm md:text-base leading-relaxed">
              Production systems and web applications built for regional agencies, health units,
              campuses, and operational workflows.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  role="tab"
                  aria-selected={isActive}
                  className={`px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium border transition-colors duration-150 ${
                    isActive
                      ? 'bg-blue-primary text-white border-blue-primary'
                      : 'bg-bg-secondary text-text-secondary border-glass-border hover:text-text-primary hover:border-blue-primary/40'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
