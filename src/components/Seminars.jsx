import { seminarsData } from '../data/portfolioData'

export default function Seminars() {
  return (
    <section id="seminars" className="py-16 md:py-24 border-t border-glass-border bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 max-w-2xl">
          <h2 className="section-title">Seminars &amp; Conferences</h2>
          <p className="text-text-secondary mt-3 text-sm md:text-base leading-relaxed">
            Technical summits, cybersecurity conferences, and academic workshops attended.
          </p>
        </div>

        <div className="border-t border-glass-border">
          {seminarsData.map((seminar, index) => (
            <div
              key={seminar.id}
              className="py-6 border-b border-glass-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-bg-secondary/40 px-3 transition-colors duration-150"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="text-xs font-mono text-text-secondary pt-1 w-6 shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <h3
                    className="text-base font-semibold text-text-primary leading-snug"
                    style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                  >
                    {seminar.title}
                  </h3>
                  {seminar.org && (
                    <p className="text-xs font-medium text-blue-light mt-1">{seminar.org}</p>
                  )}
                  {seminar.description && (
                    <p className="text-sm text-text-secondary leading-relaxed mt-1.5 max-w-3xl">
                      {seminar.description}
                    </p>
                  )}
                </div>
              </div>

              <span className="self-start sm:self-center px-3 py-1 rounded-md text-xs font-mono bg-bg-secondary border border-glass-border text-text-secondary shrink-0">
                {seminar.year}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
