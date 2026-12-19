import { useState, useEffect, useRef } from 'react'
import { personalInfo, stats, skillCategories } from '../data/portfolioData'
import { HiX, HiCheckCircle, HiAcademicCap, HiLightBulb, HiDownload } from 'react-icons/hi'

export default function About() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const prevFocusRef = useRef(null)
  const closeBtnRef = useRef(null)

  const closeMilestones = () => {
    if (window.history.state?.milestonesModal) {
      window.history.back()
    } else {
      setIsModalOpen(false)
    }
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false)
    }
    if (isModalOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isModalOpen])

  useEffect(() => {
    if (!isModalOpen) return
    prevFocusRef.current = document.activeElement
    try {
      window.history.pushState({ milestonesModal: true }, '', window.location.href)
    } catch {
      // Ignore history restrictions in sandboxed environments
    }
    setTimeout(() => closeBtnRef.current?.focus(), 0)
    const handlePopState = (event) => {
      if (!event.state?.milestonesModal) setIsModalOpen(false)
    }
    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
      try {
        prevFocusRef.current?.focus?.()
      } catch {
        // Ignore focus restoration error if trigger is unmounted
      }
    }
  }, [isModalOpen])

  return (
    <section id="about" className="py-16 md:py-24 border-t border-glass-border bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <h2 className="section-title">About</h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 mb-14 items-start">
          <div className="lg:col-span-7">
            <p className="text-text-primary text-base md:text-lg leading-relaxed mb-4">
              I design and build full-stack web applications and institutional software tailored to
              everyday administrative, healthcare, and campus operations.
            </p>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-7">
              During my internship at DOST Region 1 and capstone work at the Polytechnic College of
              La Union, I worked directly on production record management, financial disbursement,
              local-network library operations, and Arduino-based assistive hardware.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => setIsModalOpen(true)} className="btn-primary">
                Key Milestones
              </button>
              <a
                href={personalInfo.resumeUrl}
                download="ATS resume with pic -JV.pdf"
                className="btn-outline"
              >
                <HiDownload className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="surface-card rounded-xl p-5">
                <div
                  className="text-2xl md:text-3xl font-bold text-text-primary mb-1"
                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-text-secondary leading-snug">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3
            className="text-lg font-semibold text-text-primary mb-5"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Technical Stack
          </h3>
          <div className="grid md:grid-cols-3 gap-5">
            {skillCategories.map((category) => (
              <div key={category.title} className="surface-card rounded-xl p-6">
                <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-4">
                  {category.title}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const Icon = skill.icon
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-bg-primary border border-glass-border text-xs font-medium text-text-primary"
                      >
                        {Icon && <Icon className="w-3.5 h-3.5 text-blue-light" aria-hidden="true" />}
                        <span>{skill.name}</span>
                      </span>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
          onClick={closeMilestones}
          role="presentation"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="milestones-title"
            className="bg-bg-secondary border border-glass-border rounded-xl p-6 md:p-8 max-w-xl w-full relative"
          >
            <button
              ref={closeBtnRef}
              onClick={closeMilestones}
              aria-label="Close milestones modal"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-lg border border-glass-border bg-bg-primary text-text-secondary hover:text-text-primary transition-colors duration-150"
            >
              <HiX className="w-5 h-5" />
            </button>

            <h3
              id="milestones-title"
              className="text-xl md:text-2xl font-bold text-text-primary mb-2 pr-10"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Engineering Milestones
            </h3>
            <p className="text-text-secondary text-sm mb-6 leading-relaxed">
              Practical systems delivered across government, academic, and hardware projects.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: <HiAcademicCap className="w-4 h-4" />,
                  title: 'DOST Region 1 Internship',
                  desc: 'Co-developed and deployed two active internal systems (KIP Record Management and eCash Disbursement).',
                },
                {
                  icon: <HiCheckCircle className="w-4 h-4" />,
                  title: 'PCLU Campus Library Deployment',
                  desc: 'Built and deployed a campus LAN Library Management System serving daily library operations.',
                },
                {
                  icon: <HiLightBulb className="w-4 h-4" />,
                  title: 'Hardware Capstone Leadership',
                  desc: 'Led development of Eye Cane Walk, an Arduino-powered smart cane assisting visually impaired users.',
                },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex gap-3.5 items-start">
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-blue-primary/10 border border-blue-primary/25 flex items-center justify-center text-blue-light mt-0.5">
                    {icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary mb-1">{title}</h4>
                    <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
