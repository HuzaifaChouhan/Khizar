import ManufacturingCategoryCard from './ManufacturingCategoryCard.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { manufacturingDivision } from '../../data/clientsData.js'

export default function ManufacturingDivision() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={manufacturingDivision.eyebrow}
          title={manufacturingDivision.title}
          subtitle={manufacturingDivision.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {manufacturingDivision.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.07} className="h-full">
              <ManufacturingCategoryCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
