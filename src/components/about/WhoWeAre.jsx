import FramedImage from '../FramedImage.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { whoWeAre } from '../../data/aboutData.js'

export default function WhoWeAre() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Company information */}
        <div>
          <SectionHeading align="left" eyebrow={whoWeAre.eyebrow} title={whoWeAre.title} />

          <Reveal delay={0.18}>
            <p className="mt-8 text-base leading-[1.8] text-steel/85 sm:text-lg">
              {whoWeAre.content}
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-9 flex items-center gap-3">
              <span className="h-8 w-1 bg-gold" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                Manufactured With Precision. Delivered With Trust.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Industrial image */}
        <Reveal delay={0.15}>
          <FramedImage
            src={whoWeAre.image}
            alt={whoWeAre.imageAlt}
            shadowClassName="shadow-[0_28px_60px_-24px_rgba(11,22,40,0.55)]"
          />
        </Reveal>
      </div>
    </section>
  )
}
