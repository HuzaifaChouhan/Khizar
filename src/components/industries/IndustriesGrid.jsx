import IndustryCard from './IndustryCard.jsx'
import SectionNote from '../SectionNote.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { industryShowcase } from '../../data/industriesData.js'

export default function IndustriesGrid() {
  return (
    <section id="industries-we-support" className="scroll-mt-24 bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={industryShowcase.eyebrow}
          title={industryShowcase.title}
          subtitle={industryShowcase.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6 xl:grid-cols-4">
          {industryShowcase.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05} className="h-full">
              <IndustryCard item={item} index={index} />
            </Reveal>
          ))}
        </div>

        <SectionNote theme="light">{industryShowcase.note}</SectionNote>
      </div>
    </section>
  )
}
