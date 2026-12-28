import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { productsData } from '../../data/productsData.js'

export default function ProductPager({ product }) {
  const index = productsData.findIndex((item) => item.slug === product.slug)
  if (index === -1) return null

  const previous = index > 0 ? productsData[index - 1] : null
  const next = index < productsData.length - 1 ? productsData[index + 1] : null

  if (!previous && !next) return null

  return (
    <section aria-label="Product navigation" className="bg-white pb-20 md:pb-24">
      <div className="container-x">
        <nav
          aria-label="Previous and next product"
          className="flex flex-col gap-4 border-y border-slate-200 py-6 sm:flex-row sm:items-center sm:justify-between"
        >
          {previous ? (
            <Link
              to={`/products/${previous.slug}`}
              aria-label={`Previous product: ${previous.name}`}
              className="group flex items-start gap-3 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-muted sm:max-w-[46%]"
            >
              <span
                className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-navy transition-colors duration-300 group-hover:border-gold group-hover:bg-gold motion-reduce:transition-none"
                aria-hidden="true"
              >
                <ArrowLeft size={16} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-steel">
                  Previous Product
                </span>
                <span className="mt-0.5 block font-display text-base font-bold text-navy transition-colors duration-300 group-hover:text-steel motion-reduce:transition-none">
                  {previous.name}
                </span>
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" className="hidden sm:block" />
          )}

          {next ? (
            <Link
              to={`/products/${next.slug}`}
              aria-label={`Next product: ${next.name}`}
              className="group flex items-start gap-3 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-muted sm:max-w-[46%] sm:flex-row-reverse sm:text-right"
            >
              <span
                className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-navy transition-colors duration-300 group-hover:border-gold group-hover:bg-gold motion-reduce:transition-none"
                aria-hidden="true"
              >
                <ArrowRight size={16} />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-steel">
                  Next Product
                </span>
                <span className="mt-0.5 block font-display text-base font-bold text-navy transition-colors duration-300 group-hover:text-steel motion-reduce:transition-none">
                  {next.name}
                </span>
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" className="hidden sm:block" />
          )}
        </nav>
      </div>
    </section>
  )
}
