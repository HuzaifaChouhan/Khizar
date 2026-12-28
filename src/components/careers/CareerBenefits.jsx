import CareerBenefitCard from './CareerBenefitCard.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { careerBenefits } from '../../data/careersData.js'

export default function CareerBenefits() {
  return (
    <section className="border-y border-slate-200 bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={careerBenefits.eyebrow}
          title={careerBenefits.title}
          subtitle={careerBenefits.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {careerBenefits.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <CareerBenefitCard item={item} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
