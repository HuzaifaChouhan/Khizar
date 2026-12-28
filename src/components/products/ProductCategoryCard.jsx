import { Link } from 'react-router-dom'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'

export default function ProductCategoryCard({ category, productCount }) {
  // Categories with an unconfirmed division keep the availability-on-enquiry
  // label even when product entries are listed.
  const countLabel =
    category.division === 'unconfirmed'
      ? 'Enquire for Availability'
      : productCount > 0
        ? `${productCount} ${productCount === 1 ? 'Product' : 'Products'}`
        : 'Enquire for Availability'
  const hasImage = Boolean(category.image)

  return (
    <Link
      to={`/products/category/${category.slug}`}
      aria-label={
        productCount > 0
          ? `View ${category.name} category, ${productCount} products`
          : `View ${category.name} category`
      }
      className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
    >
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        {hasImage ? (
          <>
            <img
              src={category.image}
              alt={category.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            />
            {category.illustrativeImage && (
              <span className="pointer-events-none absolute bottom-2 left-2 rounded-sm bg-white/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-steel shadow-sm">
                Illustrative render
              </span>
            )}
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4">
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-gold-muted/70 bg-white/60 px-4 text-center">
              <ImageIcon size={28} className="text-gold-muted" aria-hidden="true" />
              <span className="text-xs italic text-steel">[Category Image]</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-steel/70">
                Image Pending
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-navy">
          {category.name}
        </h3>
        <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-steel">
          {countLabel}
        </p>
        {category.description && (
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {category.description}
          </p>
        )}

        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy">
          {productCount > 0 ? 'View Products' : 'View Category'}
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="text-gold-muted transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  )
}
