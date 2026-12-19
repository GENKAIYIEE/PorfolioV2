import { useTypewriter } from '../hooks/useCustomHooks'
import { personalInfo, roles } from '../data/portfolioData'
import { HiArrowRight, HiMail } from 'react-icons/hi'
import joaquin from '../assets/joaquin.JPG'

export default function Hero() {
  const typedText = useTypewriter(roles, 90, 50, 2000)

  const scrollToProjects = () => {
    const el = document.getElementById('projects')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] pt-28 pb-16 md:pt-32 md:pb-24 flex items-center bg-bg-primary text-text-primary"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
        <div className="order-2 lg:order-1 lg:col-span-7">
          <p className="text-sm font-semibold text-blue-light tracking-wide uppercase mb-3">
            {personalInfo.name}
          </p>

          <h1
            className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold mb-4 tracking-tight leading-[1.1] text-text-primary"
            style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
          >
            Building reliable web systems for real institutions.
          </h1>

          <div className="text-lg md:text-xl text-text-secondary mb-6 min-h-[1.75rem] flex items-center font-medium">
            <span className="text-text-primary">{typedText}</span>
            <span className="w-[2px] h-5 ml-1.5 bg-blue-primary animate-pulse" aria-hidden="true" />
          </div>

          <p className="text-base md:text-lg text-text-secondary max-w-xl mb-8 leading-relaxed">
            BS Information Technology graduate from the Polytechnic College of La Union (PCLU),
            focused on full-stack web systems for government agencies, health units, campuses, and
            operations teams.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <button onClick={scrollToProjects} className="btn-primary">
              <span>View Systems &amp; Projects</span>
              <HiArrowRight className="w-4 h-4" />
            </button>

            <a href="#contact" className="btn-outline">
              <HiMail className="w-4 h-4 text-blue-light" />
              <span>Contact Me</span>
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5">
          <div className="w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[380px] mx-auto lg:ml-auto lg:mr-0">
            <div className="overflow-hidden rounded-xl border border-glass-border bg-bg-secondary">
              <img
                src={joaquin}
                alt={personalInfo.name}
                className="w-full h-auto object-cover object-top aspect-[4/5]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
