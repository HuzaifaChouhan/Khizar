import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import TechnicalCategoryCard from './TechnicalCategoryCard.jsx'
import { technicalCategories } from '../../data/technicalData.js'

export default function TechnicalCategories() {
  return (
    <section className="bg-mist py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Product Categories"
          title="Technical Information by Product Range"
          subtitle="Select a product category to view the related products and details."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
          {technicalCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.07} className="h-full">
              <TechnicalCategoryCard category={category} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
