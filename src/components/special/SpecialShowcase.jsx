import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import SpecialCard from './SpecialCard.jsx'
import { specialShowcase } from '../../data/specialData.js'

export default function SpecialShowcase() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={specialShowcase.eyebrow} title={specialShowcase.title} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {specialShowcase.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <SpecialCard item={item} />
            </Reveal>
          ))}
        </div>

        <SectionNote theme="light">
          These cards are editable placeholders. They do not list confirmed products or services.
        </SectionNote>
      </div>
    </section>
  )
}
