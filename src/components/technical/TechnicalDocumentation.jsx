import { Link } from 'react-router-dom'
import { ArrowRight, BadgeCheck, ClipboardCheck, FileText, Ruler } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { technicalDocumentation } from '../../data/technicalData.js'

const ICONS = [Ruler, FileText, BadgeCheck, ClipboardCheck]

export default function TechnicalDocumentation() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24 lg:py-28">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          theme="dark"
          eyebrow={technicalDocumentation.eyebrow}
          title={technicalDocumentation.title}
          subtitle={technicalDocumentation.description}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {technicalDocumentation.items.map((item, index) => {
            const Icon = ICONS[index % ICONS.length]

            return (
              <Reveal key={item.id} delay={index * 0.07} className="h-full">
                <article className="flex h-full flex-col rounded-sm border border-white/10 bg-white/5 p-5 transition-colors duration-300 hover:border-gold/40 sm:p-6">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-gold/50 bg-gold/15 text-gold"
                    aria-hidden="true"
                  >
                    <Icon size={21} strokeWidth={1.75} />
                  </span>

                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">
                    {item.title}
                  </h3>

                  <span className="mt-3 block h-0.5 w-8 bg-gold" aria-hidden="true" />

                  <p className="mt-4 flex-1 text-sm leading-[1.75] text-white/75">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <SectionNote>
          Documentation is provided as applicable to the product category, order specifications,
          and compliance requirements.
        </SectionNote>

        <div className="mt-8">
          <Link to={technicalDocumentation.link.to} className="btn btn-gold group">
            {technicalDocumentation.link.label}
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
