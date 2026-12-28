import { ArrowUpRight, Info } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { industries } from '../data/industries.js'

export default function Industries() {
  return (
    <section id="industries" className="relative overflow-hidden bg-ink py-20 text-white md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          theme="dark"
          align="left"
          eyebrow="Sectors We Support"
          title="Industries We Support"
          subtitle="Precision-engineered components that support demanding applications across key industrial sectors."
        />

        <div className="mt-12 grid auto-rows-[190px] grid-cols-1 gap-4 sm:auto-rows-[215px] sm:grid-cols-2 lg:mt-16 lg:auto-rows-[235px] lg:grid-cols-4">
          {industries.map((industry, index) => (
            <Reveal
              key={industry.id}
              delay={index * 0.07}
              className={`h-full ${industry.featured ? 'sm:col-span-2 lg:row-span-2' : ''}`}
            >
              <div className="group relative h-full overflow-hidden rounded-sm border border-white/10">
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-ink via-ink/35 to-ink/5 transition-opacity duration-500 group-hover:opacity-85"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <span
                      aria-hidden="true"
                      className="text-[11px] font-semibold tracking-[0.22em] text-gold"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3
                      className={`mt-1.5 font-display font-bold leading-tight text-white ${
                        industry.featured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                      }`}
                    >
                      {industry.title}
                    </h3>
                    <span
                      className="mt-3 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-16"
                      aria-hidden="true"
                    />
                  </div>

                  <span
                    className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white opacity-0 transition-all duration-300 group-hover:border-gold group-hover:text-gold group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-white/60">
          <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          Industry categories are shown for illustration. They do not represent confirmed clients,
          contracts or partnerships.
        </p>
      </div>
    </section>
  )
}
