import { motion as Motion, MotionConfig } from 'framer-motion'
import { seminarsData } from '../data/portfolioData'
import {
  HiOutlineCalendar,
  HiOutlineChip,
  HiOutlineGlobe,
  HiOutlineShieldCheck,
  HiOutlineCog,
  HiOutlineOfficeBuilding,
} from 'react-icons/hi'

const SEMINAR_ICONS = {
  ai: HiOutlineChip,
  globe: HiOutlineGlobe,
  shield: HiOutlineShieldCheck,
  cog: HiOutlineCog,
}

export default function Seminars() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="seminars"
        className="py-16 md:py-24 border-t border-white/10 bg-bg-primary text-text-primary overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <Motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 md:mb-12 max-w-2xl"
          >
            <h2
              className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-text-primary mb-4"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Seminars &amp; Conferences
            </h2>

            <p className="text-sm md:text-base text-text-secondary leading-relaxed">
              Technical summits, cybersecurity conferences, and academic workshops attended to stay
              ahead in modern tech ecosystems.
            </p>
          </Motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
            {seminarsData.map((seminar, index) => {
              const Icon = SEMINAR_ICONS[seminar.iconKey] || HiOutlineOfficeBuilding
              const numLabel = String(index + 1).padStart(2, '0')
              const isFeatured = seminar.featured
              const spanClass = seminar.spanFull ? 'md:col-span-2' : 'col-span-1'

              return (
                <Motion.article
                  key={seminar.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between ${spanClass} ${
                    isFeatured
                      ? 'p-6 lg:p-8 bg-[#181719] border-[#F3C8A8]/40 hover:border-[#F3C8A8]/85 hover:bg-[#1f1c19] shadow-[0_20px_48px_-20px_rgba(243,200,168,0.18)] hover:shadow-[0_24px_56px_-18px_rgba(243,200,168,0.28)]'
                      : 'p-6 bg-[#151518] border-white/10 hover:border-[#F3C8A8]/55 hover:bg-[#1c1a18] hover:shadow-[0_18px_44px_-20px_rgba(243,200,168,0.2)]'
                  }`}
                >
                  {/* Sweeping Top Peach Accent Line */}
                  <span
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#F3C8A8]/30 via-[#F3C8A8] to-[#F3C8A8]/30 group-hover:w-full transition-all duration-300"
                    aria-hidden="true"
                  />

                  <div>
                    {/* Top Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.16em] uppercase border transition-colors duration-200 ${
                          isFeatured
                            ? 'bg-[#F3C8A8]/12 border-[#F3C8A8]/40 text-[#F3C8A8]'
                            : 'bg-white/[0.03] border-white/10 text-text-secondary group-hover:border-[#F3C8A8]/40 group-hover:text-[#F3C8A8]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 text-[#F3C8A8] shrink-0" aria-hidden="true" />
                        <span>
                          {numLabel} &middot; {seminar.badge || 'Technical Event'}
                        </span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-white/[0.03] border border-[#F3C8A8]/30 text-[#F3C8A8] shrink-0">
                        <HiOutlineCalendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{seminar.year}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className={`font-bold text-text-primary leading-snug mb-2 group-hover:text-white transition-colors duration-200 ${
                        isFeatured ? 'text-xl lg:text-2xl' : 'text-lg sm:text-xl'
                      }`}
                      style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    >
                      {seminar.title}
                    </h3>

                    {/* Organization / Host */}
                    {seminar.org && (
                      <p className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F3C8A8]/85 mb-3">
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{seminar.org}</span>
                      </p>
                    )}

                    {/* Description */}
                    {seminar.description && (
                      <p className="text-xs sm:text-sm text-text-secondary group-hover:text-text-primary/90 transition-colors duration-200 leading-relaxed max-w-4xl">
                        {seminar.description}
                      </p>
                    )}
                  </div>

                  {/* Topic Tags */}
                  {seminar.tags && seminar.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-5 pt-1">
                      {seminar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/[0.03] border border-white/10 text-text-secondary group-hover:border-white/15 hover:!border-[#F3C8A8]/60 hover:!text-[#F3C8A8] transition-colors duration-150"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </Motion.article>
              )
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
