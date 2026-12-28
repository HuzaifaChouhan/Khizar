import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { qualityGallery } from '../../data/qualityData.js'

export default function QualityGallery() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={qualityGallery.eyebrow} title={qualityGallery.title} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4">
          {qualityGallery.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-slate-200 bg-navy">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-ink/5 transition-opacity duration-500 group-hover:opacity-90"
                  aria-hidden="true"
                />
                <span
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-4 text-[11px] font-semibold tracking-[0.22em] text-gold"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span
                    className="block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-14"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <SectionNote theme="light">{qualityGallery.note}</SectionNote>
      </div>
    </section>
  )
}
