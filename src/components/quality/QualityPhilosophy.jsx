import FramedImage from '../FramedImage.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { qualityPhilosophy } from '../../data/qualityData.js'

export default function QualityPhilosophy() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow={qualityPhilosophy.eyebrow}
              title={qualityPhilosophy.title}
            />

            <Reveal delay={0.16}>
              <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
                <p className="text-base leading-[1.8] text-steel/85 sm:text-lg">
                  {qualityPhilosophy.content}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <p className="mt-8 flex items-center gap-3">
                <span className="h-8 w-1 shrink-0 bg-gold" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel sm:text-xs">
                  {qualityPhilosophy.tagline}
                </span>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="lg:col-span-6">
            <FramedImage src={qualityPhilosophy.image} alt={qualityPhilosophy.imageAlt} />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {qualityPhilosophy.blocks.map((block, index) => (
            <Reveal key={block.id} delay={index * 0.07} className="h-full">
              <article className="group flex h-full flex-col rounded-sm border border-slate-200 bg-mist p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.3)] sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg font-bold leading-snug text-navy">
                    {block.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-[11px] font-semibold tracking-[0.22em] text-gold-muted"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <span
                  className="mt-3 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-14"
                  aria-hidden="true"
                />

                <p className="mt-4 flex-1 text-sm leading-[1.75] text-steel">
                  {block.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
