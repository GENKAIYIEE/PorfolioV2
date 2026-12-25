import { personalInfo, marqueeTech } from '../data/portfolioData'
import { HiArrowRight, HiMail } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative pt-24 pb-12 md:pt-28 md:pb-16 flex flex-col justify-center overflow-hidden bg-bg-primary text-text-primary"
    >
      {/* Subtle Grid & Warm Radial Background */}
      <div className="absolute inset-0 hero-grid-bg pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 75% 32%, rgba(243, 200, 168, 0.08) 0%, rgba(18, 18, 18, 0) 52%), radial-gradient(circle at 18% 72%, rgba(243, 200, 168, 0.04) 0%, rgba(18, 18, 18, 0) 45%)',
        }}
        aria-hidden="true"
      />

      {/* Main 2-Column Hero Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <h1
              className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold mb-5 tracking-tight leading-[1.06] text-text-primary"
              style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
            >
              Building reliable
              <span className="block text-blue-primary">web systems</span>
            </h1>

            <p className="text-lg md:text-xl text-text-primary mb-3 font-medium">
              {personalInfo.title}
            </p>

            <p className="text-base md:text-lg text-text-secondary max-w-xl mb-8 leading-relaxed">
              Designing and delivering production full stack web systems for government agencies,
              health units, academic institutions, and operations teams. Experienced across the
              complete lifecycle from database architecture and role based access control to cloud
              and local network deployment for record management, financial disbursement, and
              scheduling workflows.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={scrollToProjects}
                className="btn-primary !px-4 !py-2 !text-xs sm:!text-sm"
              >
                <span>View Systems &amp; Projects</span>
                <HiArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <a
                href={personalInfo.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !px-3 !py-2 !text-xs sm:!text-sm"
                aria-label="GitHub profile"
              >
                <FaGithub className="w-3.5 h-3.5 text-blue-primary" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={personalInfo.socialLinks.email}
                className="btn-outline !px-3 !py-2 !text-xs sm:!text-sm"
                aria-label="Send email"
              >
                <HiMail className="w-3.5 h-3.5 text-blue-primary" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !px-3 !py-2 !text-xs sm:!text-sm"
                aria-label="LinkedIn profile"
              >
                <FaLinkedin className="w-3.5 h-3.5 text-blue-primary" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Column: Pure Floating Portrait */}
          <div className="order-1 lg:order-2 lg:col-span-5 relative flex justify-center lg:justify-end">
            <div
              className="absolute top-[6%] left-1/2 -translate-x-1/2 lg:left-auto lg:right-4 lg:translate-x-0 w-80 h-80 sm:w-96 sm:h-96 rounded-full pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(243, 200, 168, 0.16) 0%, rgba(243, 200, 168, 0.06) 42%, rgba(243, 200, 168, 0.015) 64%, transparent 76%)',
              }}
              aria-hidden="true"
            />

            <div
              className="relative z-10 w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[375px]"
              style={{
                maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              }}
            >
              <img
                src="/Gradpic.png"
                alt={personalInfo.name}
                decoding="async"
                className="w-full h-auto object-contain select-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Tech Stack Marquee */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full mt-8 md:mt-10">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-text-secondary/80 mb-4">
          Technologies I Work With
        </p>

        <div className="marquee-wrapper marquee-mask overflow-hidden w-full">
          <div className="marquee-track">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                className="flex items-center gap-3 pr-3 shrink-0"
                aria-hidden={dupIndex === 1 ? 'true' : undefined}
              >
                {marqueeTech.map((tech) => {
                  const Icon = tech.icon
                  return (
                    <div
                      key={`${dupIndex}-${tech.name}`}
                      className="inline-flex items-center gap-2.5 bg-white/[0.03] border border-white/10 rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-text-primary shrink-0"
                    >
                      <Icon
                        className="w-4 h-4 shrink-0"
                        style={{ color: tech.color }}
                        aria-hidden="true"
                      />
                      <span>{tech.name}</span>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
