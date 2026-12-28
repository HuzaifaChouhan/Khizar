import FramedImage from '../FramedImage.jsx'
import PlaceholderText from '../PlaceholderText.jsx'
import Reveal from '../Reveal.jsx'
import { specialIntro } from '../../data/specialData.js'

export default function SpecialIntro() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
              {specialIntro.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-4">
              <PlaceholderText size="heading" className="px-3 py-2">
                {specialIntro.title}
              </PlaceholderText>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
              <PlaceholderText size="lg">{specialIntro.content}</PlaceholderText>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-8 flex items-center gap-3">
              <span className="h-8 w-1 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                KHIZAR FORGE AND FITTINGS
              </span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-6">
          <FramedImage src={specialIntro.image} alt={specialIntro.imageAlt} />
        </Reveal>
      </div>
    </section>
  )
}
