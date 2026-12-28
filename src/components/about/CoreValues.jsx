import { CircleDot, Octagon, Plus, Triangle } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { coreValues } from '../../data/aboutData.js'

const ICONS = [Triangle, Octagon, CircleDot, Plus]

export default function CoreValues() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={coreValues.eyebrow} title={coreValues.title} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {coreValues.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length]

            return (
              <Reveal key={item.id} delay={index * 0.08} className="h-full">
                <article className="group flex h-full flex-col rounded-sm border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.3)] sm:p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold/50 bg-gold/10 text-gold-muted transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                    <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold leading-snug text-navy">
                    {item.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <span
                    className="mt-6 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-16"
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
