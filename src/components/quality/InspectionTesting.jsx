import FramedImage from '../FramedImage.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { inspectionTesting } from '../../data/qualityData.js'

export default function InspectionTesting() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:order-2 lg:col-span-6">
          <SectionHeading
            align="left"
            eyebrow={inspectionTesting.eyebrow}
            title={inspectionTesting.title}
          />

          <Reveal delay={0.16}>
            <dl className="mt-8 divide-y divide-gold-muted/30 border-y border-gold-muted/40">
              {inspectionTesting.fields.map((field, index) => (
                <div key={field.id} className="py-4 sm:py-5">
                  <dt className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel sm:text-xs">
                    <span
                      aria-hidden="true"
                      className="text-gold-muted tabular-nums"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {field.title}
                  </dt>
                  <dd className="mt-2.5 pl-8 text-sm leading-[1.75] text-slate-600">
                    {field.description}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <SectionNote theme="light">{inspectionTesting.note}</SectionNote>
        </div>

        <Reveal delay={0.15} className="lg:order-1 lg:col-span-6">
          <FramedImage
            src={inspectionTesting.image}
            alt={inspectionTesting.imageAlt}
            cornerClassName="h-24 w-24"
          />
        </Reveal>
      </div>
    </section>
  )
}
