import { Link, useParams } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, FileDown } from 'lucide-react'
import PageLayout from '../components/PageLayout.jsx'
import Breadcrumb from '../components/Breadcrumb.jsx'
import ProductGallery from '../components/products/ProductGallery.jsx'
import ProductOverview from '../components/products/ProductOverview.jsx'
import ProductAttributes from '../components/products/ProductAttributes.jsx'
import ProductApplications from '../components/products/ProductApplications.jsx'
import ProductSpecifications from '../components/products/ProductSpecifications.jsx'
import ProductInformation from '../components/products/ProductInformation.jsx'
import ProductPager from '../components/products/ProductPager.jsx'
import RelatedProducts from '../components/products/RelatedProducts.jsx'
import ProductCTA from '../components/products/ProductCTA.jsx'
import { getProductBySlug } from '../data/productsData.js'
import { getCategoryByName, getDivisionForProduct } from '../data/productCategories.js'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const categoryRecord = product ? getCategoryByName(product.category) : null
  const division = getDivisionForProduct(product)

  if (!product) {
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
              Product Not Found
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-steel/80">
              The product you are looking for does not exist or may have moved.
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

  const heroFacts = [
    ...(division ? [{ label: 'Division', value: division.name }] : []),
    ...(product.availability ? [{ label: 'Availability', value: product.availability }] : []),
    ...(product.subcategory ? [{ label: 'Product Type', value: product.subcategory }] : []),
  ]

  return (
    <PageLayout>
      <section className="bg-mist pb-20 pt-28 md:pb-28 md:pt-32 lg:pb-32 lg:pt-36">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <Breadcrumb
              items={[
                { label: 'Home', to: '/' },
                { label: 'Products', to: '/products' },
                ...(categoryRecord
                  ? [{ label: product.category, to: `/products/category/${categoryRecord.slug}` }]
                  : []),
                { label: product.name },
              ]}
            />
            <Link
              to="/products"
              className="group inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-navy transition-colors duration-300 hover:text-steel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-muted motion-reduce:transition-none"
            >
              <ArrowLeft
                size={15}
                aria-hidden="true"
                className="text-gold-muted transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
              />
              Back to Products
            </Link>
          </div>

          <div className="mt-8 grid items-start gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-16">
            <ProductGallery
              key={product.id}
              image={product.image}
              imageAlt={product.imageAlt}
              gallery={product.gallery}
              name={product.name}
              illustrativeImage={product.illustrativeImage}
            />

            <div className="lg:pt-2">
              {categoryRecord ? (
                <Link
                  to={`/products/category/${categoryRecord.slug}`}
                  className="group inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel transition-colors duration-300 hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-muted motion-reduce:transition-none sm:text-xs"
                >
                  <span
                    className="h-px w-8 bg-gold-muted transition-all duration-300 group-hover:w-10 group-hover:bg-gold motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                  {product.category}
                </Link>
              ) : (
                <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
                  <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
                  {product.category}
                </p>
              )}

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-navy sm:text-4xl lg:text-5xl">
                {product.name}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-steel/80 sm:text-lg">
                {product.description}
              </p>

              {heroFacts.length > 0 && (
                <dl className="mt-6 grid max-w-xl gap-2 rounded-sm border border-slate-200 bg-white/70 p-4 sm:grid-cols-2 sm:gap-3">
                  {heroFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className={
                        fact.label === 'Product Type' && heroFacts.length === 1
                          ? 'sm:col-span-2'
                          : ''
                      }
                    >
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-steel">
                        {fact.label}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-navy">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {product.quoteEnabled !== false && (
                  <Link
                    to={`/quote?product=${encodeURIComponent(product.slug)}`}
                    className="btn btn-gold group"
                  >
                    Request a Quote
                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </Link>
                )}

                <Link
                  to={`/products/${product.slug}#specifications`}
                  className="btn border border-navy/15 bg-white text-navy transition-colors duration-300 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted motion-reduce:transition-none"
                >
                  View Specifications
                  <ArrowDown size={16} aria-hidden="true" className="text-gold-muted" />
                </Link>

                {product.brochure && (
                  <a
                    href={product.brochure}
                    download
                    className="btn border border-navy/15 bg-white text-navy transition-colors duration-300 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted motion-reduce:transition-none"
                  >
                    Download Product Information
                    <FileDown size={16} aria-hidden="true" className="text-gold-muted" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProductOverview product={product} />
      <ProductAttributes product={product} />
      <ProductApplications product={product} />
      <ProductSpecifications product={product} />
      <ProductInformation product={product} />
      <ProductPager product={product} />
      <RelatedProducts product={product} />
      {product.quoteEnabled !== false && <ProductCTA product={product} />}
    </PageLayout>
  )
}
