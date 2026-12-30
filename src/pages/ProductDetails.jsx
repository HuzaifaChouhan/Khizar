import { ArrowDown, ArrowLeft, ArrowRight, Factory, FileDown, FileText, Layers, Ruler } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb.jsx'
import CTA from '../components/CTA.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ProductCard from '../components/products/ProductCard.jsx'
import ProductGallery from '../components/products/ProductGallery.jsx'
import { getCategoryByName, getDivisionForProduct } from '../data/productCategories.js'
import { getProductBySlug, productEnquiryMessage, productsData } from '../data/productsData.js'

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

// Sections used only on this page.

function ProductOverview({ product }) {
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

function ProductAttributes({ product }) {
  const fields = [
    product.material && { label: 'Material Details', value: product.material, icon: Layers },
    product.dimensions && {
      label: 'Dimensions & Sizes',
      value: product.dimensions,
      icon: Ruler,
    },
  ].filter(Boolean)

  if (fields.length === 0) return null

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24 lg:py-28">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/3 hidden h-80 w-80 border border-gold/15 lg:block"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          theme="dark"
          align="left"
          eyebrow="Product Details"
          title="Material & Dimensions"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {fields.map((field, index) => (
            <Reveal key={field.label} delay={index * 0.07} className="h-full">
              <article className="flex h-full flex-col rounded-sm border border-white/10 bg-white/5 p-6 transition-colors duration-300 hover:border-gold/40 motion-reduce:transition-none sm:p-7">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-gold/50 bg-gold/15 text-gold"
                  aria-hidden="true"
                >
                  <field.icon size={21} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white">
                  {field.label}
                </h3>
                <span className="mt-3 block h-0.5 w-8 bg-gold" aria-hidden="true" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/85">
                  {field.value}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const getApplicationItems = (applications) => {
  if (Array.isArray(applications)) {
    return applications.map((item) => String(item ?? '').trim()).filter(Boolean)
  }
  const text = String(applications ?? '').trim()
  return text ? [text] : []
}

function ProductApplications({ product }) {
  const items = getApplicationItems(product.applications)
  if (!items.length) return null

  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Applications" title="Product Applications" />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={`${item}-${index}`} delay={index * 0.06} className="h-full">
              <article className="flex h-full items-start gap-4 rounded-sm border border-slate-200 bg-mist/60 p-5 transition-colors duration-300 hover:border-gold/60 hover:bg-white motion-reduce:transition-none">
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/50 bg-gold/10 text-gold-muted"
                  aria-hidden="true"
                >
                  <Factory size={19} />
                </span>
                <p className="text-sm leading-relaxed text-navy">{item}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductSpecifications({ product }) {
  return (
    <section id="specifications" className="scroll-mt-24 bg-mist py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Specifications" title="Technical Specifications" />

        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-col gap-5 rounded-sm border border-slate-200 bg-white p-6 shadow-[0_24px_50px_-32px_rgba(11,22,40,0.3)] sm:flex-row sm:items-start sm:gap-6 sm:p-8">
            <span
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-gold/50 bg-gold/10 text-gold-muted"
              aria-hidden="true"
            >
              <FileText size={22} strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-navy">
                Specifications Confirmed on Enquiry
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-steel sm:text-base">
                Material grades, dimensions, pressure ratings, surface finish, and other
                technical details for {product.name} are confirmed against the applicable
                drawing, specification, or purchase requirement. Share your requirement with
                our team to confirm the details for your order.
              </p>
              <Link
                to={`/quote?product=${encodeURIComponent(product.slug)}`}
                className="btn btn-gold group mt-6"
              >
                Request a Quote
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ProductInformation({ product }) {
  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          align="left"
          eyebrow="Product Information"
          title="Additional Product Information"
        />
        <Reveal delay={0.14}>
          <div className="relative mt-10 min-h-[210px] overflow-hidden rounded-sm bg-navy p-8 text-white sm:p-10 lg:p-14">
            <span className="absolute left-0 top-0 h-full w-1 bg-gold" aria-hidden="true" />
            <span
              className="absolute right-0 top-0 h-24 w-24 border-b border-l border-gold/40"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-white/5"
              aria-hidden="true"
            />
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              <span className="h-px w-6 bg-gold-muted" aria-hidden="true" />
              {product.name}
            </p>
            <p className="mt-5 max-w-4xl text-base leading-relaxed text-white/85 sm:text-lg">
              {product.additionalInformation}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ProductPager({ product }) {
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

const MAX_RELATED = 4

function RelatedProducts({ product }) {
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

function ProductCTA({ product }) {
  return (
    <CTA
      id="product-cta"
      title="Enquire About This Product"
      subtitle={productEnquiryMessage}
      quoteTo={`/quote?product=${encodeURIComponent(product.slug)}`}
    />
  )
}