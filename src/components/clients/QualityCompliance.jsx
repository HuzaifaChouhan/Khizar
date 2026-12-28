import FramedImage from '../FramedImage.jsx'
import QualityComplianceCard from './QualityComplianceCard.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { qualityCompliance } from '../../data/clientsData.js'

export default function QualityCompliance() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow={qualityCompliance.eyebrow}
              title={qualityCompliance.title}
            />

            <Reveal delay={0.16}>
              <p className="mt-8 border-l-2 border-gold pl-5 text-base leading-relaxed text-slate-600 sm:pl-6 sm:text-lg">
                {qualityCompliance.content}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="lg:col-span-6">
            <FramedImage
              src={qualityCompliance.image}
              alt={qualityCompliance.imageAlt}
              note="Industrial image shown for illustration."
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:gap-5">
          {qualityCompliance.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.07} className="h-full">
              <QualityComplianceCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
