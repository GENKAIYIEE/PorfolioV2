import { useState, useEffect, useMemo, useRef } from 'react'
import { motion as Motion, MotionConfig } from 'framer-motion'
import { useScrollProgress, useActiveSection } from '../hooks/useCustomHooks'
import { navLinks, personalInfo } from '../data/portfolioData'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

export default function Navbar() {
  const progressRef = useRef(null)
  useScrollProgress(progressRef)
  const sectionIds = useMemo(() => navLinks.map((l) => l.id), [])
  const { activeSection, setOverride } = useActiveSection(sectionIds)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileMenuOpen])

  const scrollToSection = (id) => {
    setOverride(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setMobileMenuOpen(false)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={progressRef}
        className="scroll-progress-bar"
        aria-hidden="true"
      />

      <header className="fixed top-4 left-0 right-0 z-50 px-6 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-end md:justify-center">
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center md:gap-0.5 lg:gap-1 bg-[#121212]/90 backdrop-blur-sm border border-white/10 rounded-full px-2 py-1.5 pointer-events-auto shadow-lg shadow-black/30"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative md:px-2 lg:px-3.5 py-1.5 md:text-[11px] lg:text-sm font-medium rounded-full whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? 'text-text-primary'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.04]'
                  }`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {isActive && (
                    <Motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              )
            })}
          </nav>

          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-[#121212]/80 backdrop-blur-md border border-white/10 text-text-primary hover:border-blue-primary/50 transition-colors duration-150 pointer-events-auto"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <HiMenuAlt3 className="w-5 h-5" />
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-72 bg-bg-primary border-l border-white/10 flex flex-col z-10">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <span className="text-sm font-semibold text-text-primary">Navigation</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 bg-bg-secondary text-text-secondary hover:text-text-primary transition-colors duration-150"
                aria-label="Close navigation menu"
              >
                <HiX className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1 p-4" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className={`text-left px-4 py-2.5 rounded-full text-sm font-medium transition-colors duration-150 ${isActive
                      ? 'text-text-primary bg-white/10 border border-white/15'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/[0.04]'
                      }`}
                  >
                    {link.label}
                  </button>
                )
              })}
            </nav>
            <div className="mt-auto p-4 border-t border-white/10">
              <p className="text-xs text-text-secondary">
                &copy; {new Date().getFullYear()} {personalInfo.name}
              </p>
            </div>
          </div>
        </div>
      )}
    </MotionConfig>
  )
}
