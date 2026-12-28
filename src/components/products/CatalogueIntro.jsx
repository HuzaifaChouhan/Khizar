import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { catalogueIntro } from '../../data/productsData.js'

export default function CatalogueIntro() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading align="left" eyebrow={catalogueIntro.eyebrow} title={catalogueIntro.title} />
        </div>
        <Reveal delay={0.16} className="lg:col-span-7 lg:pt-9">
          <div className="border-l-2 border-gold pl-5 sm:pl-6">
            <p className="text-base leading-relaxed text-steel/85 sm:text-lg">
              {catalogueIntro.content}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
