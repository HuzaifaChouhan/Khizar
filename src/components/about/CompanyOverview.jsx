import FramedImage from '../FramedImage.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { companyOverview } from '../../data/aboutData.js'

export default function CompanyOverview() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Editorial image */}
        <Reveal className="lg:col-span-6">
          <FramedImage
            src={companyOverview.image}
            alt={companyOverview.imageAlt}
            cornerClassName="h-24 w-24"
          />
        </Reveal>

        {/* Text area */}
        <div className="lg:col-span-6">
          <SectionHeading
            align="left"
            eyebrow={companyOverview.eyebrow}
            title={companyOverview.title}
          />

          <Reveal delay={0.18}>
            <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
              <p className="text-base leading-[1.8] text-steel/85 sm:text-lg">
                {companyOverview.content}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="mt-8 font-display text-lg font-bold tracking-tight text-navy sm:text-xl">
              KHIZAR FORGE AND FITTINGS
            </p>
            <span className="mt-3 block h-0.5 w-10 bg-gold" aria-hidden="true" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
