import FramedImage from '../FramedImage.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { careersIntro } from '../../data/careersData.js'

export default function CareersIntro() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow={careersIntro.eyebrow}
              title={careersIntro.title}
            />

            <div className="mt-8 space-y-5 border-l-2 border-gold pl-5 sm:pl-6">
              {careersIntro.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.12 + index * 0.08}>
                  <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.2} className="lg:col-span-6">
            <FramedImage
              src={careersIntro.image}
              alt={careersIntro.imageAlt}
              note="Industrial image shown for illustration."
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
