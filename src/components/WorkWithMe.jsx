import { motion as Motion, MotionConfig } from 'framer-motion'
import { workWithMePromises, workProcessSteps } from '../data/portfolioData'
import { HiOutlineClock, HiOutlineCog, HiArrowRight } from 'react-icons/hi'
import { FaHandshake, FaRocket } from 'react-icons/fa'

const PROMISE_ICONS = {
  clock: HiOutlineClock,
  cog: HiOutlineCog,
  handshake: FaHandshake,
  rocket: FaRocket,
}

export default function WorkWithMe() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="work-with-me"
        className="py-16 md:py-24 border-t border-white/10 bg-bg-primary text-text-primary overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Centered Section Header */}
          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto mb-12 md:mb-14"
          >
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-text-primary mb-5"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Work With Me
            </h2>

            <p className="text-sm md:text-base text-text-secondary leading-relaxed max-w-2xl mx-auto">
              Partner with an award winning developer to turn your operational needs into production
              ready software. Engineered for speed, clear milestones, and absolute reliability.
            </p>
          </Motion.div>

          {/* Centered Subheader */}
          <div className="text-center mb-10 md:mb-12">
            <h3
              className="text-xl sm:text-2xl font-bold text-text-primary tracking-tight"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Why Work With Me: The Core Promises
            </h3>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-text-secondary mt-2">
              Rich, high conviction value cards
            </p>
          </div>

          {/* 2x2 Value Cards Container */}
          <div className="max-w-6xl mx-auto">
            <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-text-secondary mb-4">
              Why Clients Choose Me
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workWithMePromises.map((promise, index) => {
                const Icon = PROMISE_ICONS[promise.iconKey] || HiOutlineCog
                return (
                  <Motion.article
                    key={promise.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.42,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#151518] p-6 lg:p-8 hover:-translate-y-1 hover:border-[#F3C8A8]/55 hover:bg-[#1c1a18] hover:shadow-[0_18px_44px_-18px_rgba(243,200,168,0.22)] transition-all duration-200"
                  >
                    {/* Top Peach Accent Bar */}
                    <span
                      className="pointer-events-none absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#F3C8A8]/25 via-[#F3C8A8] to-[#F3C8A8]/25 group-hover:w-full transition-all duration-300"
                      aria-hidden="true"
                    />

                    <div className="w-11 h-11 rounded-xl bg-[#F3C8A8]/10 border border-[#F3C8A8]/25 flex items-center justify-center text-[#F3C8A8] mb-5 group-hover:bg-[#F3C8A8]/20 group-hover:border-[#F3C8A8]/65 group-hover:shadow-[0_0_20px_-4px_rgba(243,200,168,0.35)] transition-all duration-200">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <h4
                      className="text-lg sm:text-xl font-bold text-text-primary group-hover:text-white transition-colors duration-200 mb-2.5 leading-snug"
                      style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                    >
                      {promise.title}
                    </h4>

                    <p className="text-sm text-text-secondary group-hover:text-text-primary/90 transition-colors duration-200 leading-relaxed">
                      {promise.description}
                    </p>
                  </Motion.article>
                )
              })}
            </div>

            {/* Bottom Process Ribbon */}
            <Motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.42, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 rounded-2xl border border-white/10 bg-[#151518] px-6 py-5 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-[#F3C8A8]/35 transition-colors duration-200"
            >
              <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-text-secondary shrink-0">
                The 3 Step Process:
              </span>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
                {workProcessSteps.map((item, idx) => (
                  <div key={item.step} className="flex items-center gap-3 sm:gap-4">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-text-primary">
                      <span className="font-mono font-bold text-[#F3C8A8]">{item.step}</span>
                      <span>{item.title}</span>
                    </div>

                    {idx < workProcessSteps.length - 1 && (
                      <HiArrowRight
                        className="w-3.5 h-3.5 text-[#F3C8A8]/70 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </Motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
