import { Circle, Diamond, Hexagon, Square } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { capabilities } from '../../data/aboutData.js'

// Neutral geometric icons. Replace them when real capability names are added.
const ICONS = [Hexagon, Diamond, Circle, Square]

export default function CompanyCapabilities() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={capabilities.eyebrow} title={capabilities.title} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {capabilities.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length]

            return (
              <Reveal key={item.id} delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)] sm:p-7">
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold-muted/40 bg-gold/10 text-steel transition-colors duration-300 group-hover:border-gold group-hover:bg-navy group-hover:text-gold">
                      <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-[11px] font-semibold tracking-[0.22em] text-slate-500"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold leading-snug text-navy">
                    {item.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
