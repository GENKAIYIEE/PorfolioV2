import { useState, useEffect, useRef } from 'react'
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
import { projects } from '../data/portfolioData'
import {
  HiArrowLeft,
  HiArrowRight,
  HiOutlineLink,
  HiOutlineRefresh,
  HiOutlineServer,
} from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'

const SWIPE_OFFSET_THRESHOLD = 40
const SWIPE_VELOCITY_THRESHOLD = 280
const ORBIT_TICKS = Array.from({ length: 90 }, (_, i) => i * 4)

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

function OrbitalRingBackdrop({ ringRotate }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      aria-hidden="true"
    >
      <Motion.div
        className="relative w-[610px] h-[610px] will-change-transform"
        style={{ rotate: ringRotate }}
      >
        <svg viewBox="0 0 540 540" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="orbitalNodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FDE6D4" stopOpacity="1" />
              <stop offset="35%" stopColor="#F3C8A8" stopOpacity="0.65" />
              <stop offset="70%" stopColor="#F3C8A8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#F3C8A8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Outer faint dotted guide ring */}
          <circle
            cx="270"
            cy="270"
            r="242"
            fill="none"
            stroke="rgba(243, 200, 168, 0.14)"
            strokeWidth="1"
            strokeDasharray="2.5 5.5"
          />

          {/* Primary luminous orbital circle */}
          <circle
            cx="270"
            cy="270"
            r="220"
            fill="none"
            stroke="rgba(243, 200, 168, 0.42)"
            strokeWidth="1.25"
          />

          {/* Degree tick marks along perimeter */}
          {ORBIT_TICKS.map((deg) => {
            const rad = (deg * Math.PI) / 180
            const isMajor = deg % 20 === 0
            const innerR = isMajor ? 228 : 233
            const outerR = 240
            return (
              <line
                key={deg}
                x1={270 + Math.cos(rad) * innerR}
                y1={270 + Math.sin(rad) * innerR}
                x2={270 + Math.cos(rad) * outerR}
                y2={270 + Math.sin(rad) * outerR}
                stroke={
                  isMajor ? 'rgba(243, 200, 168, 0.42)' : 'rgba(243, 200, 168, 0.18)'
                }
                strokeWidth={isMajor ? '1.25' : '0.9'}
              />
            )
          })}

          {/* Top glowing orbital node (clear above front card) */}
          <circle cx="270" cy="50" r="18" fill="url(#orbitalNodeGlow)" />
          <circle cx="270" cy="50" r="4.5" fill="#FDE6D4" />

          {/* Bottom glowing orbital node (clear below front card) */}
          <circle cx="270" cy="490" r="18" fill="url(#orbitalNodeGlow)" />
          <circle cx="270" cy="490" r="4.5" fill="#FDE6D4" />
        </svg>
      </Motion.div>
    </div>
  )
}

const DEPTH_FILTER_CLASSES = {
  0: 'blur-[0px] brightness-100',
  1: 'blur-[1.5px] brightness-[0.75] hover:blur-[0px] hover:brightness-100 hover:border-[#F3C8A8]/45',
  2: 'blur-[2.5px] brightness-[0.55] hover:blur-[0.5px] hover:brightness-90 hover:border-[#F3C8A8]/35',
}

function ProjectCardContent({ project, isFront, isCompact = false, depth = 0 }) {
  const showDetails = isFront || !isCompact
  const depthClass = isFront
    ? DEPTH_FILTER_CLASSES[0]
    : (DEPTH_FILTER_CLASSES[depth] ?? 'blur-[3px] brightness-[0.4]')

  return (
    <article
      className={`rounded-2xl shadow-2xl flex flex-col justify-between transition-[color,background-color,border-color,filter] duration-200 border ${
        isFront
          ? 'p-4 sm:p-5 bg-[#18181B] border-[#F3C8A8]/65 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)]'
          : 'p-3.5 bg-[#17171A] border-white/12'
      } ${depthClass}`}
    >
      {/* Preview Image */}
      <div
        className={`relative rounded-xl overflow-hidden bg-bg-primary border border-white/10 shrink-0 ${
          isFront ? 'h-[158px] mb-3.5' : 'h-[146px] mb-2.5'
        }`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            draggable={false}
            decoding="async"
            className={
              project.imageFit === 'contain'
                ? 'w-full h-full object-contain bg-[#091836] p-2.5'
                : 'w-full h-full object-cover object-top'
            }
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4 text-xs font-mono text-text-secondary">
            Preview pending
          </div>
        )}
      </div>

      {/* Metadata & Title */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0">
          <span className="text-[11px] font-medium text-[#F3C8A8] block mb-0.5 truncate">
            {project.domain}
          </span>
          <h3
            className={`font-bold text-text-primary leading-snug line-clamp-1 ${
              isFront ? 'text-base sm:text-[17px]' : 'text-sm sm:text-[15px]'
            }`}
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            {project.title}
          </h3>
        </div>

        {showDetails && project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={isFront ? undefined : -1}
            onPointerDown={(e) => e.stopPropagation()}
            aria-label={`View ${project.title} source code on GitHub`}
            className="w-7 h-7 flex items-center justify-center rounded-lg bg-white/[0.04] border border-white/10 text-text-secondary hover:text-[#F3C8A8] hover:border-[#F3C8A8]/50 transition-colors duration-150 shrink-0"
          >
            <FaGithub className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      {/* Expanded Details (Front Center Card & Mobile Card) */}
      {showDetails && (
        <div className="mt-1.5">
          <p className="text-xs text-text-secondary leading-relaxed mb-3 line-clamp-2">
            {project.problem}
          </p>

          <div className="mb-3">
            <p className="text-[11px] font-semibold text-text-primary mb-1">
              Role &amp; Key Features
            </p>
            <ul className="space-y-1">
              {project.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="text-[11.5px] text-text-secondary leading-snug flex items-start gap-2"
                >
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-[#F3C8A8] shrink-0" />
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-1 flex items-center justify-between gap-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isFront ? undefined : -1}
                onPointerDown={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-text-secondary hover:text-[#F3C8A8] transition-colors duration-150"
              >
                <HiOutlineLink className="w-3.5 h-3.5 text-[#F3C8A8]" aria-hidden="true" />
                <span>External Link &#8599;</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-text-secondary">
                <HiOutlineServer className="w-3.5 h-3.5 text-[#F3C8A8]" aria-hidden="true" />
                <span>{project.deploymentLabel || 'Internal Deployment'}</span>
              </span>
            )}
          </div>
        </div>
      )}
    </article>
  )
}

const AUTO_ROTATE_INTERVAL_MS = 4500

export default function Projects() {
  const sectionRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)

  const prefersReducedMotion = useReducedMotion()
  const isInView = useInView(sectionRef, { amount: 0.2 })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const rawRingRotation = useTransform(scrollYProgress, [0, 1], [-55, 55])
  const smoothRingRotation = useSpring(rawRingRotation, {
    stiffness: 120,
    damping: 24,
    mass: 0.5,
  })
  const ringRotate = prefersReducedMotion ? 0 : smoothRingRotation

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

  const total = filteredProjects.length
  const safeIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0
  const currentProject = filteredProjects[safeIndex]

  useEffect(() => {
    if (prefersReducedMotion || !isInView || isPaused || total <= 1) return
    const timer = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return
      setDirection(1)
      setActiveIndex((prev) => (prev + 1) % total)
    }, AUTO_ROTATE_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, isInView, isPaused, total, activeIndex, activeCategory])

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId)
    setActiveIndex(0)
    setDirection(1)
  }

  const rotateBy = (step) => {
    if (total <= 1) return
    setDirection(step > 0 ? 1 : -1)
    setActiveIndex((prev) => (prev + step + total) % total)
  }

  const selectIndex = (targetIdx) => {
    if (targetIdx === safeIndex) return
    const diff = getCircularOffset(targetIdx, safeIndex, total)
    setDirection(diff >= 0 ? 1 : -1)
    setActiveIndex(targetIdx)
  }

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -SWIPE_OFFSET_THRESHOLD || info.velocity.x < -SWIPE_VELOCITY_THRESHOLD) {
      rotateBy(1)
    } else if (info.offset.x > SWIPE_OFFSET_THRESHOLD || info.velocity.x > SWIPE_VELOCITY_THRESHOLD) {
      rotateBy(-1)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      rotateBy(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      rotateBy(1)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="projects"
        className="py-16 md:py-24 border-t border-white/10 bg-bg-primary text-text-primary overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] xl:grid-cols-[410px_1fr] gap-10 lg:gap-6 items-center">
            {/* Left Column: Fixed Controls, Categories & Rotary Dial */}
            <Motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2
                className="text-4xl xl:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-text-primary mb-4"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                Systems &amp; Projects
              </h2>

              <p className="text-sm text-text-secondary leading-relaxed mb-6 max-w-md">
                Production systems and web applications built for regional agencies, health units,
                campuses, and operational workflows.
              </p>

              {/* Category Filter Tabs */}
              <div
                className="flex flex-wrap gap-2.5"
                role="tablist"
                aria-label="Filter projects by category"
              >
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      role="tab"
                      aria-selected={isActive}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#F3C8A8] text-[#121212] border-[#F3C8A8] font-semibold'
                          : 'bg-[#18181B]/70 text-text-secondary border-white/10 hover:text-text-primary hover:border-[#F3C8A8]/45'
                      }`}
                    >
                      {cat.label}
                    </button>
                  )
                })}
              </div>

              <hr className="border-t border-white/10 my-7 max-w-[330px]" />

              {/* Rotary Controls & Navigation */}
              <div className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-text-secondary mb-4">
                <HiOutlineRefresh className="w-3.5 h-3.5 text-[#F3C8A8]" aria-hidden="true" />
                <span>Rotate &amp; Explore Projects</span>
              </div>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <Motion.button
                    type="button"
                    onClick={() => rotateBy(-1)}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label="Rotate wheel to previous project"
                    className="w-11 h-11 rounded-full border border-[#F3C8A8]/45 bg-[#18181B]/60 hover:border-[#F3C8A8] hover:bg-[#F3C8A8]/12 hover:text-[#F3C8A8] hover:shadow-[0_0_20px_rgba(243,200,168,0.28)] text-white flex items-center justify-center transition-all duration-150"
                  >
                    <HiArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </Motion.button>

                  <Motion.button
                    type="button"
                    onClick={() => rotateBy(1)}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label="Rotate wheel to next project"
                    className="w-11 h-11 rounded-full border border-[#F3C8A8]/45 bg-[#18181B]/60 hover:border-[#F3C8A8] hover:bg-[#F3C8A8]/12 hover:text-[#F3C8A8] hover:shadow-[0_0_20px_rgba(243,200,168,0.28)] text-white flex items-center justify-center transition-all duration-150"
                  >
                    <HiArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Motion.button>
                </div>

                <div className="text-sm font-mono font-semibold tracking-wide" aria-live="polite">
                  <span className="text-[#F3C8A8]">{String(safeIndex + 1).padStart(2, '0')}</span>
                  <span className="text-text-secondary/50 mx-1.5">/</span>
                  <span className="text-text-secondary">{String(total).padStart(2, '0')}</span>
                </div>
              </div>

              <p className="text-xs text-text-secondary/80">
                Click arrows or spin the wheel to explore
              </p>
            </Motion.div>

            {/* Right Column: 3D Rotating Circular / Orbital Wheel */}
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
              className="flex justify-center"
            >
              {/* Desktop & Tablet 3D Orbital Stage */}
              <div
                role="region"
                aria-roledescription="carousel"
                aria-label="Systems and projects 3D orbital wheel"
                tabIndex={0}
                onKeyDown={handleKeyDown}
                className="hidden md:flex relative md:h-[540px] lg:h-[490px] xl:h-[610px] w-full items-center justify-center focus:outline-none"
              >
                <div className="shrink-0 md:scale-[0.88] lg:scale-[0.78] xl:scale-100 origin-center">
                  <div
                    className="relative w-[760px] h-[610px] flex items-center justify-center"
                    style={{ perspective: '1150px' }}
                  >
                    <OrbitalRingBackdrop ringRotate={ringRotate} />

                    <div
                      className="relative w-full h-full flex items-center justify-center"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                    <AnimatePresence initial={false}>
                    {filteredProjects.map((project, idx) => {
                      const rel = getCircularOffset(idx, safeIndex, total)
                      const absRel = Math.abs(rel)
                      if (absRel > 2) return null

                      const isFront = rel === 0
                      let x = 0
                      let y = 0
                      let scale = 1
                      let rotateY = 0
                      let opacity = 1
                      let zIndex = 40

                      if (rel !== 0) {
                        if (absRel === 1) {
                          x = rel * 238
                          y = 14
                          scale = 0.78
                          rotateY = rel * -26
                          opacity = 0.9
                          zIndex = 26
                        } else {
                          x = rel * 98
                          y = -114
                          scale = 0.62
                          rotateY = (rel > 0 ? -1 : 1) * 38
                          opacity = 0.56
                          zIndex = 14
                        }
                      }

                      return (
                        <Motion.div
                          key={project.id}
                          aria-hidden={!isFront}
                          onClick={!isFront ? () => selectIndex(idx) : undefined}
                          drag={isFront ? 'x' : false}
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.22}
                          whileDrag={isFront ? { scale: 0.99, cursor: 'grabbing' } : undefined}
                          onDragEnd={isFront ? handleDragEnd : undefined}
                          initial={{
                            x: rel === 0 ? 0 : rel > 0 ? 140 : -140,
                            y: rel === 0 ? 0 : -135,
                            scale: rel === 0 ? 0.92 : 0.45,
                            rotateY: rel === 0 ? 0 : (rel > 0 ? -1 : 1) * 48,
                            opacity: 0,
                          }}
                          animate={{
                            x,
                            y,
                            scale,
                            rotateY,
                            opacity,
                          }}
                          exit={{
                            scale: 0.45,
                            opacity: 0,
                            transition: { duration: 0.16, ease: 'easeOut' },
                          }}
                          transition={{
                            type: 'spring',
                            stiffness: 170,
                            damping: 24,
                            mass: 0.9,
                          }}
                          className={`absolute w-[345px] select-none ${
                            isFront
                              ? 'cursor-grab touch-pan-y pointer-events-auto'
                              : 'cursor-pointer pointer-events-auto'
                          }`}
                          style={{
                            zIndex,
                            transformStyle: 'preserve-3d',
                          }}
                        >
                          <ProjectCardContent
                            project={project}
                            isFront={isFront}
                            isCompact={true}
                            depth={absRel}
                          />
                        </Motion.div>
                      )
                    })}
                    </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Clean Swipeable Fallback */}
              <div className="md:hidden w-full">
                {currentProject && (
                  <AnimatePresence mode="wait" initial={false}>
                    <Motion.div
                      key={currentProject.id}
                      initial={{ opacity: 0, x: direction > 0 ? 36 : -36 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction > 0 ? -36 : 36 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.3}
                      onDragEnd={handleDragEnd}
                      className="touch-pan-y select-none"
                    >
                      <ProjectCardContent project={currentProject} isFront={true} isCompact={false} />
                    </Motion.div>
                  </AnimatePresence>
                )}

                <div className="flex items-center justify-center gap-1.5 mt-5">
                  {filteredProjects.map((project, idx) => {
                    const isCurrent = idx === safeIndex
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => selectIndex(idx)}
                        aria-label={`View ${project.title}`}
                        className={`h-1.5 rounded-full transition-all duration-200 ${
                          isCurrent ? 'w-6 bg-[#F3C8A8]' : 'w-1.5 bg-white/20'
                        }`}
                      />
                    )
                  })}
                </div>
              </div>
            </Motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
