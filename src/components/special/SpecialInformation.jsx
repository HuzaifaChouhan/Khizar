import { Check } from 'lucide-react'
import FramedImage from '../FramedImage.jsx'
import PlaceholderText from '../PlaceholderText.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { specialInformation } from '../../data/specialData.js'

export default function SpecialInformation() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/3 hidden h-80 w-80 border border-gold/15 lg:block"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal delay={0.1} className="lg:col-span-6">
            <FramedImage
              src={specialInformation.image}
              alt={specialInformation.imageAlt}
              note=""
              shadowClassName="shadow-[0_28px_60px_-24px_rgba(0,0,0,0.65)]"
            />
          </Reveal>

          <div className="lg:col-span-6">
            <SectionHeading
              theme="dark"
              align="left"
              eyebrow={specialInformation.eyebrow}
              title={specialInformation.title}
            />

            <Reveal delay={0.16}>
              <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
                <PlaceholderText theme="dark" size="lg">
                  {specialInformation.description}
                </PlaceholderText>
              </div>
            </Reveal>

            <ul className="mt-8 space-y-4">
              {specialInformation.points.map((point, index) => (
                <Reveal key={point} delay={0.2 + index * 0.06}>
                  <li className="flex items-start gap-3">
                    <span
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-gold/10 text-gold"
                      aria-hidden="true"
                    >
                      <Check size={14} />
                    </span>
                    <PlaceholderText theme="dark" size="body" className="px-2.5 py-1">
                      {point}
                    </PlaceholderText>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <SectionNote>
          Information shown here is an editable placeholder. Images are representative industrial
          visuals and do not show confirmed company facilities, products or capabilities.
        </SectionNote>
      </div>
    </section>
  )
}
