import { useState, useEffect, useMemo } from 'react'
import { useScrollProgress, useActiveSection } from '../hooks/useCustomHooks'
import { navLinks, personalInfo } from '../data/portfolioData'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

export default function Navbar() {
  const progress = useScrollProgress()
  const sectionIds = useMemo(() => navLinks.map((l) => l.id), [])
  const { activeSection, setOverride } = useActiveSection(sectionIds)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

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
    <>
      <div
        className="scroll-progress-bar"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-150 ${
          isScrolled ? 'nav-surface py-3' : 'py-4 bg-bg-primary/70 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-end md:justify-center">
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
                    isActive
                      ? 'text-text-primary bg-blue-primary/15'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary/70'
                  }`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {link.label}
                </button>
              )
            })}
          </nav>

          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-glass-border bg-bg-secondary text-text-primary hover:border-blue-primary/50 transition-colors duration-150"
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
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-72 bg-bg-primary border-l border-glass-border flex flex-col z-10">
            <div className="flex items-center justify-between px-5 py-4 border-b border-glass-border">
              <span className="text-sm font-semibold text-text-primary">Navigation</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-glass-border bg-bg-secondary text-text-secondary hover:text-text-primary transition-colors duration-150"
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
                    className={`text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'text-text-primary bg-blue-primary/15 border border-blue-primary/30'
                        : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'
                    }`}
                  >
                    {link.label}
                  </button>
                )
              })}
            </nav>
            <div className="mt-auto p-4 border-t border-glass-border">
              <p className="text-xs text-text-secondary">
                &copy; {new Date().getFullYear()} {personalInfo.name}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
