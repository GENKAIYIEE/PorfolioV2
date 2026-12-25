import { motion as Motion, MotionConfig } from 'framer-motion'
import { educationData } from '../data/portfolioData'
import {
  HiAcademicCap,
  HiLocationMarker,
  HiExternalLink,
  HiOutlineDesktopComputer,
  HiOutlineBadgeCheck,
  HiOutlineOfficeBuilding,
  HiOutlineBookOpen,
  HiOutlinePencilAlt,
  HiOutlineUserGroup,
  HiOutlineSparkles,
  HiCheck,
} from 'react-icons/hi'
import { FaTrophy, FaRocket, FaAward } from 'react-icons/fa'

const HONOR_ICONS = {
  trophy: FaTrophy,
  code: HiOutlineDesktopComputer,
  rocket: FaRocket,
  medal: HiOutlineBadgeCheck,
}

const HIGHLIGHT_ICONS = {
  pencil: HiOutlinePencilAlt,
  group: HiOutlineUserGroup,
}

function AcademicCrestWatermark() {
  return (
    <svg
      viewBox="0 0 220 220"
      aria-hidden="true"
      className="pointer-events-none absolute right-2 sm:right-5 top-10 w-44 h-44 sm:w-52 sm:h-52 text-[#F3C8A8] opacity-[0.14] group-hover:opacity-[0.22] group-hover:scale-105 transition-all duration-300"
    >
      {/* Outer seal ring */}
      <circle cx="110" cy="110" r="92" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle
        cx="110"
        cy="110"
        r="83"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="3 4"
      />
      <circle cx="110" cy="110" r="64" fill="none" stroke="currentColor" strokeWidth="1.1" />

      {/* Circular seal typography */}
      <defs>
        <path id="crestTopArc" d="M 38 110 A 72 72 0 0 1 182 110" />
        <path id="crestBottomArc" d="M 182 112 A 72 72 0 0 1 38 112" />
      </defs>
      <text
        fill="currentColor"
        fontSize="10"
        fontWeight="600"
        letterSpacing="3.2"
        fontFamily="Plus Jakarta Sans, sans-serif"
        opacity="0.85"
      >
        <textPath href="#crestTopArc" startOffset="50%" textAnchor="middle">
          ACADEMIC EMBLEM
        </textPath>
      </text>
      <text
        fill="currentColor"
        fontSize="9"
        fontWeight="600"
        letterSpacing="3.4"
        fontFamily="Plus Jakarta Sans, sans-serif"
        opacity="0.7"
      >
        <textPath href="#crestBottomArc" startOffset="50%" textAnchor="middle">
          PCLU LA UNION
        </textPath>
      </text>

      {/* Laurel wreath branches flanking the shield */}
      <path
        d="M58 128 C54 108 58 92 67 80 M58 128 C64 144 76 156 94 162"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M55 112 L62 117 M56 98 L64 104 M61 86 L68 93 M65 138 L73 137 M76 150 L83 147"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M162 128 C166 108 162 92 153 80 M162 128 C156 144 144 156 126 162"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M165 112 L158 117 M164 98 L156 104 M159 86 L152 93 M155 138 L147 137 M144 150 L137 147"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Center shield */}
      <path
        d="M110 72 L139 83 V111 C139 130 126 144 110 151 C94 144 81 130 81 111 V83 Z"
        fill="rgba(243, 200, 168, 0.06)"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {/* Graduation cap inside shield */}
      <path
        d="M91 106 L110 96 L129 106 L110 116 Z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M98 111 V122 C98 126 122 126 122 122 V111"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M126 108 V120" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

export default function Education() {
  const college = educationData.find((item) => item.id === 'college')
  const shs = educationData.find((item) => item.id === 'shs')

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="education"
        className="py-16 md:py-24 border-t border-white/10 bg-bg-primary text-text-primary overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <Motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 max-w-2xl"
          >
            <h2
              className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-text-primary mb-4"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Education
            </h2>

            <p className="text-sm md:text-base text-text-secondary leading-relaxed">
              Academic foundation in Information Technology and applied software engineering.
            </p>
          </Motion.div>

          {/* Asymmetrical Interactive Two-Card Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
            {/* CARD 1: Tertiary Education (7 Columns) */}
            {college && (
              <Motion.div
                initial={{ opacity: 0, x: -26, scale: 0.98 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-7 relative"
              >
                {/* Floating Honors Pill Badge on Upper-Right Rim */}
                <div className="absolute -top-3.5 right-6 z-20 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#191614] border border-[#F3C8A8]/65 shadow-[0_0_24px_-4px_rgba(243,200,168,0.45)]">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F3C8A8] opacity-70" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F3C8A8]" />
                  </span>
                  <FaAward className="w-3.5 h-3.5 text-[#F3C8A8]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold text-text-primary tracking-wide">
                    {college.honors?.length || 4} Honors &amp; Awards
                  </span>
                </div>

                {/* Outer luminous double-frame effect matching reference */}
                <div className="relative h-full p-[3px] rounded-[1.15rem] bg-gradient-to-br from-[#F3C8A8]/35 via-[#F3C8A8]/12 to-[#F3C8A8]/30 shadow-[0_0_38px_-10px_rgba(243,200,168,0.28)]">
                  <article className="group relative h-full overflow-hidden bg-[#181719] border border-[#F3C8A8]/45 hover:border-[#F3C8A8]/90 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300">
                    {/* Soft subtle warm upper-left gradient wash inside card */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-70"
                      style={{
                        background:
                          'radial-gradient(circle at 14% 10%, rgba(243, 200, 168, 0.08) 0%, transparent 48%), radial-gradient(circle at 86% 90%, rgba(243, 200, 168, 0.05) 0%, transparent 44%)',
                      }}
                      aria-hidden="true"
                    />

                    {/* Top Shimmering Border Line */}
                    <span
                      className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#F3C8A8]/20 via-[#F3C8A8] to-[#F3C8A8]/20 group-hover:w-full transition-all duration-500"
                      aria-hidden="true"
                    />

                    <AcademicCrestWatermark />

                    <div className="relative z-10">
                      {/* Top Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pr-2">
                        <span className="relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#241f1c] border border-[#F3C8A8]/45 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F3C8A8] shadow-[0_0_16px_-4px_rgba(243,200,168,0.35)]">
                          <HiAcademicCap className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{college.level}</span>
                        </span>

                        <div className="flex items-center gap-2.5">
                          <span className="text-xs sm:text-sm font-mono font-semibold text-[#F3C8A8]">
                            {college.period}
                          </span>
                          {college.link && (
                            <a
                              href={college.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Visit ${college.school} page`}
                              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-[#F3C8A8]/25 flex items-center justify-center text-text-secondary hover:text-[#F3C8A8] hover:border-[#F3C8A8]/80 hover:shadow-[0_0_16px_rgba(243,200,168,0.28)] transition-all duration-200"
                            >
                              <HiExternalLink className="w-4 h-4" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Institution & Degree */}
                      <h3
                        className="text-2xl sm:text-[1.75rem] font-bold text-text-primary tracking-tight leading-snug mb-3 group-hover:text-white transition-colors duration-200"
                        style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                      >
                        {college.school}
                      </h3>

                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3C8A8]/[0.12] border border-[#F3C8A8]/45 text-xs sm:text-sm font-medium text-text-primary mb-3 shadow-[0_0_20px_-6px_rgba(243,200,168,0.35)]">
                        <HiAcademicCap className="w-4 h-4 text-[#F3C8A8] shrink-0" aria-hidden="true" />
                        <span>{college.degree}</span>
                      </div>

                      <p className="flex items-center gap-2 text-xs sm:text-sm text-text-secondary mb-6">
                        <HiLocationMarker
                          className="w-3.5 h-3.5 text-[#F3C8A8]/85 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {college.location} &middot; {college.completedLabel}
                        </span>
                      </p>

                      {/* Honors Sub-header */}
                      <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-text-secondary mb-3.5">
                        Key Academic Distinctions &amp; Honors
                      </p>

                      {/* 2x2 Staggered Honor Cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
                        {college.honors?.map((honor, idx) => {
                          const Icon = HONOR_ICONS[honor.iconKey] || FaTrophy
                          return (
                            <Motion.div
                              key={honor.id}
                              initial={{ opacity: 0, y: 12 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: 'some' }}
                              transition={{
                                duration: 0.35,
                                delay: 0.1 + idx * 0.07,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="group/honor relative flex items-start gap-3 p-3.5 rounded-xl bg-[#161517]/95 border border-white/10 hover:-translate-y-1 hover:border-[#F3C8A8]/70 hover:bg-[#231d19] hover:shadow-[0_0_24px_-6px_rgba(243,200,168,0.35)] transition-all duration-200 cursor-default"
                            >
                              <div className="w-9 h-9 rounded-lg bg-[#F3C8A8]/12 border border-[#F3C8A8]/30 flex items-center justify-center text-[#F3C8A8] shrink-0 group-hover/honor:bg-[#F3C8A8]/22 group-hover/honor:border-[#F3C8A8]/75 transition-colors duration-200">
                                <Icon className="w-4 h-4" aria-hidden="true" />
                              </div>

                              <div className="min-w-0 pr-3">
                                <h4
                                  className="text-sm font-semibold text-text-primary group-hover/honor:text-[#F3C8A8] transition-colors duration-200 leading-snug"
                                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                                >
                                  {honor.title}
                                </h4>
                                <p className="text-xs text-text-secondary leading-snug mt-0.5">
                                  {honor.subtitle}
                                </p>
                              </div>

                              <HiOutlineSparkles
                                className="w-3.5 h-3.5 text-[#F3C8A8] opacity-0 group-hover/honor:opacity-90 transition-opacity duration-200 shrink-0 absolute top-3 right-3"
                                aria-hidden="true"
                              />
                            </Motion.div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Bottom Tags */}
                    <div className="relative z-10 flex flex-wrap gap-2 pt-1">
                      {college.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/[0.03] border border-white/10 text-text-secondary hover:border-[#F3C8A8]/55 hover:text-[#F3C8A8] transition-colors duration-150"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              </Motion.div>
            )}

            {/* CARD 2: Senior High School (5 Columns) */}
            {shs && (
              <Motion.div
                initial={{ opacity: 0, x: 26, scale: 0.98 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-5"
              >
                <article className="group relative h-full overflow-hidden bg-[#151518] border border-white/12 hover:border-[#F3C8A8]/35 rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_20px_50px_-20px_rgba(243,200,168,0.16)]">
                  {/* Top Subtle Accent Line */}
                  <span
                    className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-[#F3C8A8]/80 group-hover:w-full transition-all duration-500"
                    aria-hidden="true"
                  />

                  <div>
                    {/* Top Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/15 text-[11px] font-semibold tracking-[0.16em] uppercase text-text-secondary group-hover:text-text-primary group-hover:border-[#F3C8A8]/30 transition-colors duration-200">
                        <HiOutlineOfficeBuilding className="w-3.5 h-3.5 text-[#F3C8A8]" aria-hidden="true" />
                        <span>{shs.level}</span>
                      </span>

                      <span className="text-xs sm:text-sm font-mono font-semibold text-[#F3C8A8]">
                        {shs.period}
                      </span>
                    </div>

                    {/* Institution & Strand */}
                    <h3
                      className="text-xl font-bold text-text-primary leading-snug mb-1 group-hover:text-white transition-colors duration-200"
                      style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    >
                      {shs.school}
                    </h3>
                    {shs.shortName && (
                      <p className="text-sm font-medium text-[#F3C8A8]/80 mb-4">{shs.shortName}</p>
                    )}

                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/12 text-xs sm:text-sm font-medium text-text-primary mb-3">
                      <HiOutlineBookOpen
                        className="w-4 h-4 text-[#F3C8A8] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{shs.degree}</span>
                    </div>

                    <p className="flex items-center gap-2 text-xs sm:text-sm text-text-secondary mb-6">
                      <HiLocationMarker
                        className="w-3.5 h-3.5 text-[#F3C8A8]/85 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{shs.location}</span>
                    </p>

                    {/* Foundation Highlights */}
                    <div className="space-y-3 mb-6">
                      {shs.highlights?.map((item, idx) => {
                        const Icon = HIGHLIGHT_ICONS[item.iconKey] || HiOutlinePencilAlt
                        return (
                          <Motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{
                              duration: 0.35,
                              delay: 0.15 + idx * 0.08,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="group/item flex items-start justify-between gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:-translate-y-0.5 hover:border-[#F3C8A8]/45 hover:bg-[#F3C8A8]/[0.05] transition-all duration-200 cursor-default"
                          >
                            <div className="flex items-start gap-3 min-w-0">
                              <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 group-hover/item:border-[#F3C8A8]/50 group-hover/item:bg-[#F3C8A8]/15 flex items-center justify-center text-[#F3C8A8] shrink-0 transition-colors duration-200">
                                <Icon className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <div className="min-w-0">
                                <h4
                                  className="text-sm font-semibold text-text-primary group-hover/item:text-[#F3C8A8] transition-colors duration-200 leading-snug mb-1"
                                  style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                                >
                                  {item.title}
                                </h4>
                                <p className="text-xs text-text-secondary leading-relaxed">
                                  {item.description}
                                </p>
                              </div>
                            </div>

                            <HiCheck
                              className="w-4 h-4 text-[#F3C8A8]/60 group-hover/item:text-[#F3C8A8] group-hover/item:scale-110 transition-all duration-200 shrink-0 mt-1"
                              aria-hidden="true"
                            />
                          </Motion.div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Bottom Tag */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {shs.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-[11px] font-medium bg-white/[0.03] border border-white/10 text-text-secondary hover:border-[#F3C8A8]/45 hover:text-[#F3C8A8] transition-colors duration-150"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Motion.div>
            )}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
