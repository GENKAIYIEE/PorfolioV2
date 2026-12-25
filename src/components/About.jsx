import { useState, useEffect, useRef } from 'react'
import { motion as Motion, MotionConfig } from 'framer-motion'
import { personalInfo, stats, coreCapabilities } from '../data/portfolioData'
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
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        className="py-16 md:py-24 border-t border-white/10 bg-bg-primary text-text-primary overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Intro & CTAs */}
            <Motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <h2
                className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-text-primary mb-5"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                About
              </h2>

              <p className="text-base md:text-lg font-medium text-text-primary leading-relaxed mb-4">
                I design and build full stack web systems tailored to institutional operations.
              </p>

              <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-8">
                I have engineered and deployed production software across regional government agencies
                including DOST Region 1, municipal health units, and academic campuses such as the
                Polytechnic College of La Union. My work spans financial disbursement pipelines,
                institutional record management, local network operations, and custom hardware
                integrations.
              </p>

              <div className="flex flex-wrap gap-3.5">
                <button onClick={() => setIsModalOpen(true)} className="btn-primary">
                  Key Milestones
                </button>
                <a
                  href={personalInfo.resumeUrl}
                  download="ATS resume with pic -JV.pdf"
                  className="btn-outline"
                >
                  <HiDownload className="w-4 h-4 text-[#F3C8A8]" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </Motion.div>

            {/* Right Column: Stats + Core Capabilities */}
            <div className="lg:col-span-7 space-y-8">
              {/* Top Row: 3 Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {stats.map((stat, idx) => (
                  <Motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.38,
                      delay: idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <div className="group relative h-full overflow-hidden bg-white/[0.02] border border-[#F3C8A8]/25 rounded-xl p-5 hover:-translate-y-1 hover:bg-[#1e1b18] hover:border-[#F3C8A8] hover:shadow-[0_10px_28px_-10px_rgba(243,200,168,0.28)] transition-all duration-200 cursor-default">
                      <span
                        className="absolute top-0 left-0 h-[2px] w-0 bg-[#F3C8A8] group-hover:w-full transition-all duration-200"
                        aria-hidden="true"
                      />
                      <div
                        className="text-3xl font-bold text-[#F3C8A8] mb-1 group-hover:translate-x-0.5 group-hover:text-[#fde6d4] transition-all duration-200"
                        style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                      >
                        {stat.value}
                      </div>
                      <div className="text-xs text-text-secondary group-hover:text-text-primary transition-colors duration-200 leading-snug">
                        {stat.label}
                      </div>
                    </div>
                  </Motion.div>
                ))}
              </div>

              {/* Bottom Row: Core Capabilities */}
              <div>
                <div className="inline-flex items-center gap-2.5 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#F3C8A8] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium tracking-[0.22em] uppercase text-text-secondary">
                    Core Capabilities
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {coreCapabilities.map((item, idx) => (
                    <Motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 0.38,
                        delay: 0.1 + idx * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <div className="group relative h-full overflow-hidden bg-white/[0.02] border border-white/10 rounded-xl p-5 hover:-translate-y-1 hover:bg-[#1e1b18] hover:border-[#F3C8A8]/80 hover:shadow-[0_10px_28px_-10px_rgba(243,200,168,0.22)] transition-all duration-200 cursor-default">
                        <span
                          className="absolute top-0 left-0 h-[2px] w-0 bg-[#F3C8A8] group-hover:w-full transition-all duration-200"
                          aria-hidden="true"
                        />
                        <h3
                          className="text-sm font-semibold text-text-primary group-hover:text-[#F3C8A8] transition-colors duration-200 mb-2"
                          style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                        >
                          {item.title}
                        </h3>
                        <p className="text-xs text-text-secondary group-hover:text-text-primary/90 transition-colors duration-200 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </Motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          onClick={closeMilestones}
          role="presentation"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="milestones-title"
            className="bg-bg-secondary border border-white/10 rounded-xl p-6 md:p-8 max-w-xl w-full relative"
          >
            <button
              ref={closeBtnRef}
              onClick={closeMilestones}
              aria-label="Close milestones modal"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 bg-bg-primary text-text-secondary hover:text-text-primary transition-colors duration-150"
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
                  desc: 'Collaborated on developing and deploying two active internal systems (KIP Record Management and eCash Disbursement).',
                },
                {
                  icon: <HiCheckCircle className="w-4 h-4" />,
                  title: 'PCLU Campus Library Deployment',
                  desc: 'Built and deployed a campus LAN Library Management System serving daily library operations.',
                },
                {
                  icon: <HiLightBulb className="w-4 h-4" />,
                  title: 'Hardware Capstone Leadership',
                  desc: 'Led development of Eye Cane Walk, a smart cane powered by Arduino assisting visually impaired users.',
                },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex gap-3.5 items-start">
                  <div className="shrink-0 w-9 h-9 rounded-lg bg-[#F3C8A8]/10 border border-[#F3C8A8]/25 flex items-center justify-center text-[#F3C8A8] mt-0.5">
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
    </MotionConfig>
  )
}
