import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'
import PageLayout from '../components/PageLayout.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import ProductGrid from '../components/products/ProductGrid.jsx'
import CTA from '../components/CTA.jsx'
import Reveal from '../components/Reveal.jsx'
import { getCategoryBySlug, getDivisionById } from '../data/productCategories.js'
import { productEnquiryMessage, productsData } from '../data/productsData.js'

export default function ProductCategory() {
  const { slug } = useParams()
  const category = getCategoryBySlug(slug)
  const division = category?.division ? getDivisionById(category.division) : null
  const categoryProducts = category
    ? productsData.filter((product) => product.category === category.name)
    : []
  const hasEnquiryAvailability = categoryProducts.some((product) => product.availability)

  if (!category) {
    return (
      <PageLayout>
        <section className="flex min-h-[72svh] items-center bg-mist pb-24 pt-36 md:pb-32 md:pt-40">
          <div className="container-x text-center">
            <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
              KHIZAR FORGE AND FITTINGS
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
            </p>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Category Not Found
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-steel/80">
              The product category you are looking for does not exist or may have moved.
            </p>
            <Link to="/products" className="btn btn-dark group mt-8">
              Back to Products
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>
      </PageLayout>
    )
  }

  return (
    <PageLayout>
      <section className="bg-mist pb-20 pt-28 md:pb-24 md:pt-32 lg:pt-36">
        <div className="container-x">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              { label: category.name },
            ]}
          />

          <Reveal>
            <p className="mt-8 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
              {division ? division.name : 'Product Category'}
            </p>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-4xl lg:text-5xl">
              {category.name}
            </h1>
            <p className="mt-4 text-base text-steel" role="status">
              {categoryProducts.length}{' '}
              {categoryProducts.length === 1 ? 'product' : 'products'} in this category
              {hasEnquiryAvailability && (
                <>
                  {' '}
                  <span aria-hidden="true">·</span> Enquire for Availability
                </>
              )}
            </p>
            {category.description && (
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-steel/80">
                {category.description}
              </p>
            )}
            {division?.description && (
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-steel/80">
                {division.description}
              </p>
            )}

            <div className="mt-8 max-w-2xl overflow-hidden rounded-sm border border-slate-200 bg-white shadow-[0_24px_45px_-28px_rgba(11,22,40,0.4)]">
              {category.image ? (
                <>
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  {category.illustrativeImage && (
                    <p className="border-t border-slate-200 bg-mist/60 px-4 py-2.5 text-xs text-steel">
                      Illustrative render only. Not a photograph of a Khizar Forge and Fittings product.
                    </p>
                  )}
                </>
              ) : (
                <div className="flex aspect-[16/9] w-full items-center justify-center bg-mist p-4">
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-gold-muted/70 bg-white/60 px-4 text-center">
                    <ImageIcon size={30} className="text-gold-muted" aria-hidden="true" />
                    <span className="text-xs italic text-steel">Image coming soon</span>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-steel/70">
                      Image Pending
                    </span>
                  </div>
                </div>
              )}
            </div>
          </Reveal>

          {categoryProducts.length > 0 ? (
            <ProductGrid products={categoryProducts} />
          ) : (
            <div className="mt-10 rounded-sm border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="font-display text-lg font-bold text-navy">
                No individual products are listed in this category yet.
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-steel">
                Send us your requirement and our team will help with the available range.
              </p>
            </div>
          )}

          <div className="mt-10">
            <Link to="/products" className="btn btn-dark group">
              Back to Products
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="text-gold transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      <CTA
        id="product-category-cta"
        title="Looking for a Specific Product?"
        subtitle={productEnquiryMessage}
      />
    </PageLayout>
  )
}
