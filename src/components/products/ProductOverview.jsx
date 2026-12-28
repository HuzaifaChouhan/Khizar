import { Link } from 'react-router-dom'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { getCategoryByName, getDivisionForProduct } from '../../data/productCategories.js'

export default function ProductOverview({ product }) {
  const categoryRecord = getCategoryByName(product.category)
  const division = getDivisionForProduct(product)
  const summaryRows = [
    { label: 'Product Name', value: product.name },
    ...(division ? [{ label: 'Division', value: division.name }] : []),
    ...(product.availability ? [{ label: 'Availability', value: product.availability }] : []),
    {
      label: 'Category',
      value: product.category,
      to: categoryRecord ? `/products/category/${categoryRecord.slug}` : null,
    },
    ...(product.subcategory ? [{ label: 'Product Type', value: product.subcategory }] : []),
  ]

  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Overview" title="Product Overview" />

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12">
          <Reveal delay={0.1}>
            <div className="border-l-2 border-gold pl-5 sm:pl-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                About {product.name}
              </p>
              <p className="mt-4 text-base leading-relaxed text-steel/85 sm:text-lg">
                {product.overview}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <aside
              aria-label="Product summary"
              className="rounded-sm border border-slate-200 bg-mist/70 p-5 sm:p-6"
            >
              <span className="block h-0.5 w-8 bg-gold" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-bold text-navy">Product Summary</h3>
              <dl className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                {summaryRows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4 py-3"
                  >
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                      {row.label}
                    </dt>
                    <dd className="text-right text-sm font-semibold text-navy">
                      {row.to ? (
                        <Link
                          to={row.to}
                          className="underline-offset-4 transition-colors duration-300 hover:text-steel hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted motion-reduce:transition-none"
                        >
                          {row.value}
                        </Link>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
