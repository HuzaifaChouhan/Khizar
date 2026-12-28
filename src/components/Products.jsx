import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { homepageFeaturedProducts } from '../data/productsData.js'

export default function Products() {
  return (
    <section id="products" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Products"
          title="Precision-Engineered Products"
          subtitle="Explore our range of industrial forge and fitting solutions."
        />

        <div className="mt-12 grid gap-6 sm:auto-rows-fr sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {homepageFeaturedProducts.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.4)]">
                <span
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span
                    aria-hidden="true"
                    className="text-[11px] font-semibold tracking-[0.22em] text-slate-500"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">{product.name}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>

                  <Link
                    to={`/products/${product.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy transition-colors duration-300 hover:text-steel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-muted"
                    aria-label={`View details for ${product.name}`}
                  >
                    View Details
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold-muted"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex justify-center lg:mt-14">
            <Link
              to="/products"
              className="btn btn-dark group uppercase tracking-[0.14em]"
            >
              View All Products
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="text-gold transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
