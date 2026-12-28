import FramedImage from '../FramedImage.jsx'
import Reveal from '../Reveal.jsx'
import { technicalIntro } from '../../data/technicalData.js'

export default function TechnicalIntro() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
              {technicalIntro.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              {technicalIntro.title}
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
              <p className="text-base leading-[1.8] text-steel/85 sm:text-lg">
                {technicalIntro.description}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-8 flex items-center gap-3">
              <span className="h-8 w-1 shrink-0 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel sm:text-xs">
                Manufactured With Precision. Delivered With Trust.
              </span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-6">
          <FramedImage src={technicalIntro.image} alt={technicalIntro.imageAlt} />
        </Reveal>
      </div>
    </section>
  )
}
