import { motion as Motion, MotionConfig } from 'framer-motion'
import { experiences } from '../data/portfolioData'

export default function Experience() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="experience"
        className="py-16 md:py-24 border-t border-white/10 bg-bg-primary text-text-primary overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-6">
          {/* Section Header */}
          <Motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 md:mb-12"
          >
            <h2
              className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-text-primary mb-4"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Experience
            </h2>

            <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-2xl">
              A history of roles, institutional collaboration, and system deployments across
              government and educational operations.
            </p>
          </Motion.div>

          {/* Linear Career Timeline */}
          <div className="relative border-t border-white/10">
            {/* Continuous Vertical Timeline Guide */}
            <span
              className="pointer-events-none absolute left-3 sm:left-5 top-0 bottom-0 w-px bg-white/10 z-20"
              aria-hidden="true"
            />

            {experiences.map((item, idx) => {
              const orgLine = item.type
                ? `${item.organization} \u00B7 ${item.type}`
                : item.organization

              return (
                <Motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative pl-9 sm:pl-12 pr-3 sm:pr-5 py-7 sm:py-8 border-b border-white/10 transition-colors duration-200 hover:bg-white/[0.025] hover:border-b-[#F3C8A8]/35 hover:shadow-[inset_0_1px_0_rgba(243,200,168,0.16),0_12px_30px_-16px_rgba(243,200,168,0.14)]"
                >
                  {/* Left Glowing Segment Highlight on Hover */}
                  <span
                    className="pointer-events-none absolute left-3 sm:left-5 top-0 bottom-0 w-px bg-[#F3C8A8]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20"
                    aria-hidden="true"
                  />

                  {/* Timeline Node Dot */}
                  <span
                    className="pointer-events-none absolute left-3 sm:left-5 top-[2.15rem] sm:top-[2.4rem] -translate-x-1/2 z-30 flex items-center justify-center w-5 h-5 rounded-full bg-[#F3C8A8]/15 group-hover:bg-[#F3C8A8]/30 group-hover:scale-125 transition-all duration-200"
                    aria-hidden="true"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#F3C8A8] shadow-[0_0_10px_rgba(243,200,168,0.75)] group-hover:shadow-[0_0_14px_rgba(243,200,168,1)] transition-shadow duration-200" />
                  </span>

                  {/* 3-Column Timeline Row */}
                  <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,2.5fr)] gap-4 md:gap-6 lg:gap-8 items-start">
                    {/* Column 1: Time & Badge */}
                    <div className="flex flex-wrap items-center md:flex-col md:items-start gap-2.5 md:gap-2">
                      <p className="text-sm font-semibold text-[#F3C8A8] leading-snug">
                        {item.period}
                      </p>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium bg-white/[0.03] border border-white/10 text-text-secondary group-hover:border-[#F3C8A8]/40 group-hover:bg-[#F3C8A8]/10 group-hover:text-text-primary transition-colors duration-200">
                        {item.badge}
                      </span>
                    </div>

                    {/* Column 2: Role & Employer */}
                    <div>
                      <h3
                        className="text-lg sm:text-xl font-bold text-text-primary group-hover:text-[#F3C8A8] transition-colors duration-200 leading-snug mb-1"
                        style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                      >
                        {item.role}
                      </h3>
                      <p className="text-xs sm:text-sm text-text-secondary group-hover:text-text-primary/80 transition-colors duration-200 leading-relaxed">
                        {orgLine}
                      </p>
                    </div>

                    {/* Column 3: Impact & Contribution */}
                    <p className="text-xs sm:text-sm text-text-secondary group-hover:text-text-primary/90 group-hover:translate-x-0.5 transition-all duration-200 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Motion.article>
              )
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
