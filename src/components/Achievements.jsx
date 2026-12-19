import { useState, useEffect, useCallback, useRef } from 'react'
import { achievements } from '../data/portfolioData'
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi'

export default function Achievements() {
  const [selectedIdx, setSelectedIdx] = useState(null)
  const prevFocusRef = useRef(null)
  const closeBtnRef = useRef(null)
  const selected = selectedIdx !== null ? achievements[selectedIdx] : null

  const closeModal = useCallback(() => {
    if (window.history.state?.certificateModal) {
      window.history.back()
    } else {
      setSelectedIdx(null)
    }
  }, [])

  const goPrev = useCallback(() => {
    setSelectedIdx((i) => (i > 0 ? i - 1 : achievements.length - 1))
  }, [])

  const goNext = useCallback(() => {
    setSelectedIdx((i) => (i < achievements.length - 1 ? i + 1 : 0))
  }, [])

  useEffect(() => {
    if (selectedIdx === null) return
    prevFocusRef.current = document.activeElement
    try {
      window.history.pushState({ certificateModal: true }, '', window.location.href)
    } catch {
      // Ignore history errors in restricted environments
    }
    setTimeout(() => closeBtnRef.current?.focus(), 0)
    const handlePop = (e) => {
      if (!e.state?.certificateModal) setSelectedIdx(null)
    }
    window.addEventListener('popstate', handlePop)
    return () => {
      window.removeEventListener('popstate', handlePop)
      try {
        prevFocusRef.current?.focus?.()
      } catch {
        // Ignore focus restoration error
      }
    }
  }, [selectedIdx])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeModal()
      if (e.key === 'ArrowLeft') goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    if (selectedIdx !== null) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIdx, closeModal, goPrev, goNext])

  return (
    <>
      <section id="achievements" className="py-16 md:py-24 border-t border-glass-border bg-bg-primary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 max-w-2xl">
            <h2 className="section-title">Achievements &amp; Certifications</h2>
            <p className="text-text-secondary mt-3 text-sm md:text-base leading-relaxed">
              Academic honors, internship recognitions, and competitive milestones. Click any card
              to view the full certificate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className="surface-card rounded-xl overflow-hidden text-left flex flex-col h-full group cursor-pointer"
              >
                <div className="relative w-full aspect-[16/10] bg-bg-primary border-b border-glass-border overflow-hidden">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.org}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1 w-full">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-medium text-blue-light">{item.org}</span>
                    <span className="text-xs font-mono text-text-secondary">{item.year}</span>
                  </div>

                  <h3
                    className="text-base font-bold text-text-primary group-hover:text-blue-light transition-colors duration-150 mb-2"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  >
                    {item.title}
                  </h3>

                  <p className="text-xs text-text-secondary leading-relaxed line-clamp-3 mb-4">
                    {item.description}
                  </p>

                  <span className="mt-auto text-xs font-medium text-blue-light">
                    {item.label || 'View Certificate'} &rarr;
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          onClick={closeModal}
          role="presentation"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-title"
            className="relative w-full max-w-2xl bg-bg-secondary border border-glass-border rounded-xl overflow-hidden"
          >
            <button
              ref={closeBtnRef}
              onClick={closeModal}
              aria-label="Close certificate preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-lg bg-bg-primary/90 border border-glass-border text-text-primary hover:border-blue-primary/50 transition-colors duration-150"
            >
              <HiX className="w-5 h-5" />
            </button>

            <div className="relative bg-bg-primary border-b border-glass-border flex items-center justify-center">
              {selected.image && (
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-auto object-contain max-h-[60vh]"
                />
              )}

              <button
                type="button"
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg bg-bg-primary/90 border border-glass-border text-text-primary hover:border-blue-primary/50 transition-colors duration-150"
                aria-label="Previous certificate"
              >
                <HiChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg bg-bg-primary/90 border border-glass-border text-text-primary hover:border-blue-primary/50 transition-colors duration-150"
                aria-label="Next certificate"
              >
                <HiChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-medium text-blue-light">{selected.org}</span>
                <span className="text-xs font-mono text-text-secondary">
                  {selected.year} &middot; {selectedIdx + 1} / {achievements.length}
                </span>
              </div>
              <h3
                id="cert-title"
                className="text-lg font-bold text-text-primary mb-2"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {selected.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">{selected.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
