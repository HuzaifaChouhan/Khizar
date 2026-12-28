import { ClipboardCheck, FileText, Ruler, ShieldCheck } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { qualityRequirements } from '../../data/qualityData.js'

const ICONS = {
  specifications: Ruler,
  documentation: FileText,
  compliance: ShieldCheck,
  inspection: ClipboardCheck,
}

export default function QualityRequirements() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={qualityRequirements.eyebrow}
          title={qualityRequirements.title}
          subtitle={qualityRequirements.content}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {qualityRequirements.items.map((item, index) => {
            const Icon = ICONS[item.icon]

            return (
              <Reveal key={item.id} delay={index * 0.07} className="h-full">
                <article className="group flex h-full flex-col rounded-sm border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.3)] sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold-muted/40 bg-gold/15 text-gold-muted transition-colors duration-500 group-hover:bg-gold group-hover:text-navy"
                      aria-hidden="true"
                    >
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[11px] font-semibold tracking-[0.22em] text-gold-muted"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy">
                    {item.title}
                  </h3>

                  <span
                    className="mt-3 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-14"
                    aria-hidden="true"
                  />

                  <p className="mt-4 flex-1 text-sm leading-[1.75] text-steel">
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
