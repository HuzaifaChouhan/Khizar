import ProductCard from './ProductCard.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { productsData } from '../../data/productsData.js'

const MAX_RELATED = 4

export default function RelatedProducts({ product }) {
  const seen = new Set([product.slug])

  const explicit = Array.isArray(product.relatedProducts) ? product.relatedProducts : []
  const explicitItems = explicit
    .map((slug) => productsData.find((item) => item.slug === slug))
    .filter((item) => {
      if (!item || seen.has(item.slug)) return false
      seen.add(item.slug)
      return true
    })

  let visible
  if (explicitItems.length > 0) {
    visible = explicitItems.slice(0, MAX_RELATED)
  } else {
    const others = productsData.filter((item) => item.slug !== product.slug)
    const sameCategory = others.filter((item) => item.category === product.category)
    const sameSubcategory = sameCategory.filter(
      (item) => product.subcategory && item.subcategory === product.subcategory,
    )
    const restOfCategory = sameCategory.filter(
      (item) => !sameSubcategory.some((match) => match.slug === item.slug),
    )

    visible = [...sameSubcategory, ...restOfCategory].slice(0, MAX_RELATED)
  }

  if (!visible.length) return null

  return (
    <section className="bg-mist py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Explore More" title="Related Products" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <ProductCard product={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
