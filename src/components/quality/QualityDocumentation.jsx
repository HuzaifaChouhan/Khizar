import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, FileText, SearchCheck } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { qualityDocumentation } from '../../data/qualityData.js'

const ICONS = {
  ibr: BadgeCheck,
  material: FileText,
  inspection: SearchCheck,
}

export default function QualityDocumentation() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/3 hidden h-80 w-80 border border-gold/15 lg:block"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              theme="dark"
              align="left"
              eyebrow={qualityDocumentation.eyebrow}
              title={qualityDocumentation.title}
            />
          </div>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="border-l-2 border-gold pl-5 sm:pl-6">
              <p className="text-base leading-[1.8] text-white/80 sm:text-lg">
                {qualityDocumentation.content}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {qualityDocumentation.items.map((item, index) => {
            const Icon = ICONS[item.icon]

            return (
              <Reveal key={item.id} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-sm bg-white p-5 text-navy transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_45px_-22px_rgba(0,0,0,0.55)] sm:p-6">
                  <div className="flex h-32 items-center justify-center rounded-sm border border-gold-muted/40 bg-mist">
                    <span
                      className="flex h-16 w-16 items-center justify-center rounded-sm border border-gold-muted/50 bg-gold/15 text-gold-muted"
                      aria-hidden="true"
                    >
                      <Icon size={30} strokeWidth={1.6} />
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-steel">
                      Documentation {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy sm:text-xl">
                    {item.title}
                  </h3>

                  <span className="mt-3 block h-0.5 w-8 bg-gold" aria-hidden="true" />

                  <p className="mt-4 flex-1 text-sm leading-[1.75] text-slate-600">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <SectionNote>{qualityDocumentation.note}</SectionNote>

        <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
          <Link to={qualityDocumentation.cta.to} className="btn btn-gold group w-full sm:w-auto">
            {qualityDocumentation.cta.label}
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <Link
            to={qualityDocumentation.secondaryCta.to}
            className="btn btn-outline-light w-full sm:w-auto"
          >
            {qualityDocumentation.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  )
}
