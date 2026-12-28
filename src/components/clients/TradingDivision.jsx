import TradingCategoryCard from './TradingCategoryCard.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { tradingDivision } from '../../data/clientsData.js'

export default function TradingDivision() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          theme="dark"
          eyebrow={tradingDivision.eyebrow}
          title={tradingDivision.title}
          subtitle={tradingDivision.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {tradingDivision.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.07} className="h-full">
              <TradingCategoryCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
