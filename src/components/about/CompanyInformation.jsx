import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { additionalInfo } from '../../data/aboutData.js'

export default function CompanyInformation() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading align="left" eyebrow={additionalInfo.eyebrow} title={additionalInfo.title} />

        <Reveal delay={0.14}>
          <div className="relative mt-10 min-h-[210px] overflow-hidden rounded-sm bg-navy p-8 text-white sm:p-10 lg:mt-12 lg:p-14">
            <span className="absolute left-0 top-0 h-full w-1 bg-gold" aria-hidden="true" />
            <span
              className="absolute right-0 top-0 h-24 w-24 border-b border-l border-gold/40"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-white/5"
              aria-hidden="true"
            />

            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              <span className="h-px w-6 bg-gold-muted" aria-hidden="true" />
              KHIZAR FORGE AND FITTINGS
            </p>

            <div className="mt-5 max-w-4xl">
              <p className="whitespace-pre-line text-base leading-relaxed text-white/85 sm:text-lg">
                {additionalInfo.content}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
