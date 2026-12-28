import ClientSegmentCard from './ClientSegmentCard.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { clientSegments } from '../../data/clientsData.js'

export default function ClientSegments() {
  return (
    <section className="border-y border-slate-200 bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={clientSegments.eyebrow}
          title={clientSegments.title}
          subtitle={clientSegments.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {clientSegments.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <ClientSegmentCard item={item} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
