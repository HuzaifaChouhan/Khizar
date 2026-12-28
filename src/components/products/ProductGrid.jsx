import ProductCard from './ProductCard.jsx'
import Reveal from '../Reveal.jsx'

export default function ProductGrid({ products }) {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <Reveal key={product.id} delay={index * 0.06} className="h-full">
          <ProductCard product={product} />
        </Reveal>
      ))}
    </div>
  )
}
