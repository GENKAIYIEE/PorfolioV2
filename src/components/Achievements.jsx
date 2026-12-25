import { useState, useEffect, useCallback, useRef } from 'react'
import {
  motion as Motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useReducedMotion,
} from 'framer-motion'
import { achievements } from '../data/portfolioData'
import {
  HiX,
  HiChevronLeft,
  HiChevronRight,
  HiSearch,
  HiOutlineExternalLink,
} from 'react-icons/hi'

const SWIPE_OFFSET_THRESHOLD = 45
const SWIPE_VELOCITY_THRESHOLD = 300
const AUTO_CYCLE_INTERVAL_MS = 4500

const STACK_DEPTH_STYLES = {
  0: 'brightness-100',
  1: 'brightness-[0.76] hover:brightness-100',
  2: 'brightness-[0.54] hover:brightness-85',
  3: 'brightness-[0.38]',
}

function CredentialCardContent({ item, isFront, depth = 0, onInspect }) {
  const depthStyle = isFront ? STACK_DEPTH_STYLES[0] : (STACK_DEPTH_STYLES[depth] ?? 'brightness-[0.34]')

  return (
    <article
      className={`relative h-full rounded-2xl overflow-hidden flex flex-col justify-between transition-[color,border-color,filter,box-shadow] duration-200 border ${
        isFront
          ? 'p-4 sm:p-5 bg-[#19171A] border-[#F3C8A8]/90 shadow-[0_0_40px_-6px_rgba(243,200,168,0.45),0_26px_60px_-14px_rgba(0,0,0,0.92),inset_0_1px_1px_rgba(255,240,228,0.4)]'
          : 'p-4 bg-[#151417] border-white/25 hover:border-[#F3C8A8]/65 shadow-[0_22px_50px_-14px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.22)]'
      } ${depthStyle}`}
    >
      {/* Subtle Diagonal Glass Specular Reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background: isFront
            ? 'radial-gradient(circle at 12% 10%, rgba(243, 200, 168, 0.14) 0%, transparent 45%), linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.03) 34%, transparent 56%)'
            : 'linear-gradient(135deg, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.025) 34%, transparent 56%)',
        }}
      />

      {/* Certificate Preview Image */}
      <div className="relative z-10 aspect-[16/10] rounded-xl overflow-hidden bg-bg-primary border border-white/15 mb-3.5 shrink-0">
        {item.image && (
          <img
            src={item.image}
            alt={`${item.title} (${item.org})`}
            draggable={false}
            decoding="async"
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        )}

        {isFront ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onInspect()
            }}
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121212]/88 border border-white/25 text-[11px] font-medium text-text-primary hover:border-[#F3C8A8] hover:text-[#F3C8A8] transition-colors duration-150 shadow-lg"
          >
            <HiSearch className="w-3.5 h-3.5 text-[#F3C8A8]" aria-hidden="true" />
            <span>View Full Certificate</span>
          </button>
        ) : (
          item.badge && (
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center px-2.5 py-1 rounded-md bg-[#121212]/82 border border-white/20 text-[10px] font-medium text-text-primary/90 shadow-md">
              {item.badge}
            </span>
          )
        )}
      </div>

      {/* Credential Details */}
      <div className="relative z-10 flex flex-col flex-1">
        <p className="text-xs text-text-secondary/95 mb-1 truncate">
          <span>{item.org}</span>
          <span className="mx-1.5 text-[#F3C8A8]/75">&middot;</span>
          <span className="font-mono text-[#F3C8A8]">{item.year}</span>
        </p>

        <h3
          className="text-lg sm:text-xl font-bold text-text-primary leading-snug mb-2"
          style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
        >
          {item.title}
        </h3>

        <p className="text-xs sm:text-[13px] text-text-secondary leading-relaxed line-clamp-2 mb-3.5">
          {item.description}
        </p>

        {isFront && (
          <div className="mt-auto space-y-2.5 pt-1">
            {item.badge && (
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-md text-[11px] font-medium bg-[#F3C8A8]/15 border border-[#F3C8A8]/40 text-[#F3C8A8]">
                  {item.badge}
                </span>
              </div>
            )}

            <div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onInspect()
                }}
                onPointerDown={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3C8A8] hover:text-[#f8dac3] transition-colors duration-150"
              >
                <span>{item.label || 'Inspect Certificate'}</span>
                <HiOutlineExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export default function Achievements() {
  const sectionRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [modalIdx, setModalIdx] = useState(null)
  const [isPaused, setIsPaused] = useState(false)

  const prevFocusRef = useRef(null)
  const closeBtnRef = useRef(null)

  const prefersReducedMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { amount: 0.2 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const rawStackY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const rawStackRotate = useTransform(scrollYProgress, [0, 1], [1.6, -1.6])
  const smoothStackY = useSpring(rawStackY, { stiffness: 120, damping: 24, mass: 0.5 })
  const smoothStackRotate = useSpring(rawStackRotate, { stiffness: 120, damping: 24, mass: 0.5 })
  const stackY = prefersReducedMotion ? 0 : smoothStackY
  const stackRotate = prefersReducedMotion ? 0 : smoothStackRotate

  const honorsCount = achievements.filter((a) => a.category === 'Academic Honors').length
  const recognitionCount = achievements.filter(
    (a) => a.category === 'Recognitions & Competitions'
  ).length

  const categories = [
    { id: 'All', label: `All Credentials (${achievements.length})` },
    { id: 'Academic Honors', label: `Academic Honors (${honorsCount})` },
    {
      id: 'Recognitions & Competitions',
      label: `Internships & Awards (${recognitionCount})`,
    },
  ]

  const filteredCredentials =
    activeCategory === 'All'
      ? achievements
      : achievements.filter((item) => item.category === activeCategory)

  const total = filteredCredentials.length
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0
  const activeCredential = filteredCredentials[safeIndex]
  const modalItem = modalIdx !== null ? filteredCredentials[modalIdx] : null

  useEffect(() => {
    if (prefersReducedMotion || !isInView || isPaused || modalIdx !== null || total <= 1) return
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return
      setDirection(1)
      setActiveIndex((prev) => (prev + 1) % total)
    }, AUTO_CYCLE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, isInView, isPaused, modalIdx, total, activeIndex, activeCategory])

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId)
    setActiveIndex(0)
    setDirection(1)
  }

  const stepIndex = (step) => {
    if (total <= 1) return
    setDirection(step > 0 ? 1 : -1)
    setActiveIndex((prev) => (prev + step + total) % total)
  }

  const selectIndex = (idx) => {
    if (idx === safeIndex) return
    setDirection(idx > safeIndex ? 1 : -1)
    setActiveIndex(idx)
  }

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -SWIPE_OFFSET_THRESHOLD || info.velocity.x < -SWIPE_VELOCITY_THRESHOLD) {
      stepIndex(1)
    } else if (info.offset.x > SWIPE_OFFSET_THRESHOLD || info.velocity.x > SWIPE_VELOCITY_THRESHOLD) {
      stepIndex(-1)
    }
  }

  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      stepIndex(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      stepIndex(1)
    }
  }

  const closeModal = useCallback(() => {
    if (window.history.state?.certificateModal) {
      window.history.back()
    } else {
      setModalIdx(null)
    }
  }, [])

  const goModalPrev = useCallback(() => {
    if (total <= 1) return
    setModalIdx((i) => (i > 0 ? i - 1 : total - 1))
  }, [total])

  const goModalNext = useCallback(() => {
    if (total <= 1) return
    setModalIdx((i) => (i < total - 1 ? i + 1 : 0))
  }, [total])

  useEffect(() => {
    if (modalIdx === null) return
    prevFocusRef.current = document.activeElement
    try {
      window.history.pushState({ certificateModal: true }, '', window.location.href)
    } catch {
      // Ignore history restrictions in sandboxed environments
    }
    setTimeout(() => closeBtnRef.current?.focus(), 0)
    const handlePop = (e) => {
      if (!e.state?.certificateModal) setModalIdx(null)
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
  }, [modalIdx])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') closeModal()
      if (e.key === 'ArrowLeft') goModalPrev()
      if (e.key === 'ArrowRight') goModalNext()
    }
    if (modalIdx !== null) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modalIdx, closeModal, goModalPrev, goModalNext])

  const maxStackDepth = Math.min(3, Math.max(0, total - 1))

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="achievements"
        className="py-16 md:py-24 border-t border-white/10 bg-bg-primary text-text-primary overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Header, Filters & Interactive Credential Index */}
            <Motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="lg:col-span-5"
            >
              <h2
                className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-text-primary mb-4"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Achievements &amp;
                <span className="block">Certifications</span>
              </h2>

              <p className="text-sm md:text-base text-text-secondary leading-relaxed mb-6 max-w-md">
                Academic honors, internship recognitions, and competitive milestones. Click to
                inspect verified credentials.
              </p>

              {/* Category Filter Pills */}
              <div
                className="flex flex-wrap gap-2 mb-7"
                role="tablist"
                aria-label="Filter credentials by category"
              >
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#F3C8A8] text-[#121212] border-[#F3C8A8] font-semibold'
                          : 'bg-white/[0.02] text-text-secondary border-white/10 hover:text-text-primary hover:border-[#F3C8A8]/45'
                      }`}
                    >
                      {cat.label}
                    </button>
                  )
                })}
              </div>

              {/* Credential Index */}
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-text-secondary mb-3">
                  Credential Index
                </p>

                <ul className="space-y-2.5" role="listbox" aria-label="Select credential">
                  {filteredCredentials.map((item, idx) => {
                    const isSelected = idx === safeIndex
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => selectIndex(idx)}
                          className={`group flex items-center gap-3 text-left text-xs sm:text-sm transition-colors duration-150 ${
                            isSelected
                              ? 'text-text-primary font-semibold'
                              : 'text-text-secondary hover:text-text-primary'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 transition-all duration-150 ${
                              isSelected
                                ? 'bg-[#F3C8A8] shadow-[0_0_10px_rgba(243,200,168,0.85)] scale-110'
                                : 'bg-white/25 group-hover:bg-[#F3C8A8]/60'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{item.indexLabel || item.title}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Motion.div>

            {/* Right Column: 3D Diagonal Certificate Stack */}
            <Motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setIsPaused(false)
                }
              }}
              className="lg:col-span-7 flex justify-center"
            >
              {/* Desktop & Tablet 3D Diagonal Stack */}
              <div
                role="region"
                aria-roledescription="carousel"
                aria-label="Achievements and certifications showcase"
                tabIndex={0}
                onKeyDown={handleStageKeyDown}
                className="hidden md:flex relative md:h-[565px] lg:h-[595px] w-full items-center justify-center focus:outline-none"
              >
                <div className="shrink-0 md:scale-[0.84] lg:scale-[0.82] xl:scale-100 origin-center">
                  <Motion.div
                    style={{ y: stackY, rotateZ: stackRotate }}
                    className="relative w-[640px] h-[590px] flex items-end justify-start pb-16 pl-7 will-change-transform"
                  >
                    {/* 3D Frosted Glass Display Tray Underneath Cards */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-2 right-0 bottom-3 h-40 z-0"
                      style={{ perspective: '950px' }}
                    >
                      <div
                        className="relative w-full h-full rounded-2xl border border-white/15 bg-gradient-to-tr from-[#F3C8A8]/14 via-white/[0.045] to-white/[0.015] shadow-[0_24px_50px_-10px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.2)]"
                        style={{
                          transform: 'rotateX(62deg) rotateZ(-6deg) skewX(24deg)',
                          transformOrigin: 'center bottom',
                        }}
                      >
                        {/* Warm peach light spill reflected from front glass card */}
                        <div
                          className="absolute inset-0 rounded-2xl"
                          style={{
                            background:
                              'radial-gradient(ellipse 56% 54% at 28% 72%, rgba(243, 200, 168, 0.28) 0%, rgba(243, 200, 168, 0.08) 48%, transparent 78%)',
                          }}
                        />
                        {/* Beveled thick glass front rim */}
                        <div className="absolute -bottom-2.5 left-0 right-0 h-2.5 rounded-b-2xl bg-gradient-to-r from-[#F3C8A8]/25 via-white/10 to-white/[0.03] border-b border-white/15" />
                      </div>
                    </div>

                    {/* Stacked Diagonal Glass Certificate Cards */}
                    <div className="relative z-10 w-[375px] h-[465px]">
                      <AnimatePresence initial={false}>
                        {filteredCredentials.map((item, idx) => {
                          const offset = (idx - safeIndex + total) % total
                          if (offset > maxStackDepth) return null

                          const isFront = offset === 0
                          const x = offset * 80
                          const y = -offset * 38
                          const scale = 1 - offset * 0.08
                          const rotateY = 16
                          const zIndex = 40 - offset * 10

                          return (
                            <Motion.div
                              key={item.id}
                              aria-hidden={!isFront}
                              onClick={!isFront ? () => selectIndex(idx) : undefined}
                              drag={isFront ? 'x' : false}
                              dragConstraints={{ left: 0, right: 0 }}
                              dragElastic={0.22}
                              whileHover={
                                !isFront
                                  ? { y: y - 10, x: x - 6, scale: scale + 0.02 }
                                  : undefined
                              }
                              whileDrag={isFront ? { scale: 0.99, cursor: 'grabbing' } : undefined}
                              onDragEnd={isFront ? handleDragEnd : undefined}
                              initial={{
                                transformPerspective: 1200,
                                x: 195,
                                y: -112,
                                scale: 0.72,
                                rotateY: 20,
                                opacity: 0,
                              }}
                              animate={{
                                transformPerspective: 1200,
                                x,
                                y,
                                scale,
                                rotateY,
                                opacity: 1,
                              }}
                              exit={{
                                transformPerspective: 1200,
                                x: -105,
                                y: 24,
                                scale: 0.92,
                                rotateY: 12,
                                opacity: 0,
                                transition: { duration: 0.18, ease: 'easeOut' },
                              }}
                              transition={{
                                type: 'spring',
                                stiffness: 175,
                                damping: 24,
                                mass: 0.9,
                              }}
                              className={`absolute inset-0 select-none ${
                                isFront
                                  ? 'cursor-grab touch-pan-y pointer-events-auto'
                                  : 'cursor-pointer pointer-events-auto'
                              }`}
                              style={{ zIndex }}
                            >
                              <CredentialCardContent
                                item={item}
                                isFront={isFront}
                                depth={offset}
                                onInspect={() => setModalIdx(idx)}
                              />
                            </Motion.div>
                          )
                        })}
                      </AnimatePresence>
                    </div>
                  </Motion.div>
                </div>
              </div>

              {/* Mobile Swipeable Card View */}
              <div className="md:hidden w-full">
                {activeCredential && (
                  <AnimatePresence mode="wait" initial={false}>
                    <Motion.div
                      key={activeCredential.id}
                      initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.28}
                      onDragEnd={handleDragEnd}
                      className="touch-pan-y select-none"
                    >
                      <CredentialCardContent
                        item={activeCredential}
                        isFront={true}
                        depth={0}
                        onInspect={() => setModalIdx(safeIndex)}
                      />
                    </Motion.div>
                  </AnimatePresence>
                )}
              </div>
            </Motion.div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Full Certificate Inspection */}
      {modalItem && (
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
            className="relative w-full max-w-2xl bg-[#18181B] border border-[#F3C8A8]/35 rounded-2xl overflow-hidden shadow-2xl"
          >
            <button
              ref={closeBtnRef}
              onClick={closeModal}
              aria-label="Close certificate preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-lg bg-[#121212]/90 border border-white/15 text-text-primary hover:border-[#F3C8A8] hover:text-[#F3C8A8] transition-colors duration-150"
            >
              <HiX className="w-5 h-5" />
            </button>

            <div className="relative bg-bg-primary border-b border-white/10 flex items-center justify-center">
              {modalItem.image && (
                <img
                  src={modalItem.image}
                  alt={modalItem.title}
                  className="w-full h-auto object-contain max-h-[62vh]"
                />
              )}

              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goModalPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg bg-[#121212]/90 border border-white/15 text-text-primary hover:border-[#F3C8A8] hover:text-[#F3C8A8] transition-colors duration-150"
                    aria-label="Previous certificate"
                  >
                    <HiChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goModalNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg bg-[#121212]/90 border border-white/15 text-text-primary hover:border-[#F3C8A8] hover:text-[#F3C8A8] transition-colors duration-150"
                    aria-label="Next certificate"
                  >
                    <HiChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="text-xs font-medium text-[#F3C8A8]">{modalItem.org}</span>
                <span className="text-xs font-mono text-text-secondary">
                  {modalItem.year} &middot; {modalIdx + 1} / {total}
                </span>
              </div>
              <h3
                id="cert-title"
                className="text-lg font-bold text-text-primary mb-2"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {modalItem.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">{modalItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </MotionConfig>
  )
}
