import { BadgeCheck, ClipboardCheck, Ruler, SearchCheck, ShieldCheck } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { qualityProcess } from '../../data/qualityData.js'

const ICONS = [ClipboardCheck, SearchCheck, Ruler, ShieldCheck, BadgeCheck]

export default function QualityProcess() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          theme="dark"
          eyebrow={qualityProcess.eyebrow}
          title={qualityProcess.title}
          subtitle={qualityProcess.subtitle}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5 xl:gap-5">
          {qualityProcess.items.map((item, index) => {
            const Icon = ICONS[index]

            return (
              <Reveal key={item.id} delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-navy p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_24px_45px_-22px_rgba(0,0,0,0.65)] xl:p-6">
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className="font-display text-4xl font-extrabold leading-none text-gold"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-gold/10 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-navy">
                      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-[1.75] text-white/75">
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

        <SectionNote>{qualityProcess.note}</SectionNote>
      </div>
    </section>
  )
}
