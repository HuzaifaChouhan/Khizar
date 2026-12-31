import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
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

            <Gallery key={category.slug} slides={getSlides(category)} />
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

// Used only on this page: image carousel with a full-size viewer.

const roundButton =
  'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted'

// How long each image stays before the carousel moves on.
const SLIDE_DELAY_MS = 3000

// The category photo first, then any catalogue pages.
function getSlides(category) {
  const photo = category.image
    ? [
        {
          title: category.name,
          image: category.image,
          alt: category.imageAlt,
          illustrative: category.illustrativeImage,
        },
      ]
    : []
  const pages = (category.catalogue ?? []).map((page) => ({
    ...page,
    alt: `Catalogue page: ${page.title}`,
  }))

  return [...photo, ...pages]
}

function Gallery({ slides }) {
  const [index, setIndex] = useState(0)
  const [viewerOpen, setViewerOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [keyboardFocus, setKeyboardFocus] = useState(false)
  const slide = slides[index]
  // Waits while someone is looking closely: mouse over it, tabbing through it, or full size.
  const paused = hovered || keyboardFocus || viewerOpen

  // Depends on index, so clicking an arrow restarts the 3 seconds.
  useEffect(() => {
    if (paused || slides.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = setTimeout(() => setIndex((index + 1) % slides.length), SLIDE_DELAY_MS)
    return () => clearTimeout(timer)
  }, [index, paused, slides.length])

  if (!slide) {
    return (
      <div className="mt-8 flex h-[280px] flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-gold-muted/70 bg-white text-center">
        <ImageIcon size={30} className="text-gold-muted" aria-hidden="true" />
        <span className="text-xs italic text-steel">Image coming soon</span>
      </div>
    )
  }

  const go = (step) => setIndex((index + step + slides.length) % slides.length)
  const arrowClass = `${roundButton} absolute top-1/2 -translate-y-1/2 border-navy/15 bg-white/90 text-navy shadow-md`

  return (
    <div
      className="mt-8 overflow-hidden rounded-sm border border-slate-200 bg-white shadow-[0_24px_45px_-28px_rgba(11,22,40,0.4)]"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setKeyboardFocus(event.target.matches(':focus-visible'))}
      onBlur={() => setKeyboardFocus(false)}
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => setViewerOpen(true)}
          aria-label={`Open full size: ${slide.title}`}
          className="block h-[320px] w-full cursor-zoom-in sm:h-[460px] lg:h-[600px]"
        >
          <img src={slide.image} alt={slide.alt} className="h-full w-full object-contain" />
        </button>

        {slides.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${arrowClass} left-3`}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${arrowClass} right-3`}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-slate-200 px-4 py-3 text-sm">
        <p className="font-semibold text-navy" aria-live={paused ? 'polite' : 'off'}>
          {slide.title}
        </p>
        <p className="shrink-0 text-steel">
          {index + 1} / {slides.length}
        </p>
      </div>

      {slide.illustrative && (
        <p className="border-t border-slate-200 bg-mist/60 px-4 py-2.5 text-xs text-steel">
          Illustrative render only. Not a photograph of a Khizar Forge and Fittings product.
        </p>
      )}

      {viewerOpen && (
        <CatalogueViewer
          pages={slides}
          index={index}
          onChange={setIndex}
          onClose={() => setViewerOpen(false)}
        />
      )}
    </div>
  )
}

function CatalogueViewer({ pages, index, onChange, onClose }) {
  const dialogRef = useRef(null)
  const [zoomed, setZoomed] = useState(false)
  const page = pages[index]

  // A native modal dialog keeps keyboard focus inside and closes on Escape.
  useEffect(() => {
    dialogRef.current.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const go = (step) => {
    setZoomed(false)
    onChange((index + step + pages.length) % pages.length)
  }

  const darkButton = `${roundButton} border-white/20 text-white`

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' && !zoomed) go(-1)
        if (event.key === 'ArrowRight' && !zoomed) go(1)
      }}
      aria-label={`Image viewer: ${page.title}`}
      className="m-auto h-[94svh] max-h-none w-[96vw] max-w-5xl overflow-hidden rounded-sm bg-navy p-0 backdrop:bg-ink/80"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 px-4 py-3 text-white">
          <p className="mr-auto min-w-0 truncate text-sm font-semibold sm:text-base">
            {page.title} ({index + 1}/{pages.length})
          </p>
          <button type="button" onClick={() => go(-1)} aria-label="Previous page" className={darkButton}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next page" className={darkButton}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? 'Zoom out' : 'Zoom in'} className={darkButton}>
            {zoomed ? <ZoomOut size={18} aria-hidden="true" /> : <ZoomIn size={18} aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => dialogRef.current.close()} aria-label="Close viewer" className={darkButton}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-auto bg-white">
          <img
            key={page.image}
            src={page.image}
            alt={page.alt}
            className={zoomed ? 'w-[200%] max-w-none sm:w-[160%]' : 'h-full w-full object-contain p-3'}
          />
        </div>
      </div>
    </dialog>
  )
}