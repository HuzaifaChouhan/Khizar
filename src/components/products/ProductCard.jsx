import { Link } from 'react-router-dom'
import { ArrowRight, Image as ImageIcon } from 'lucide-react'

export default function ProductCard({ product }) {
  const hasImage = Boolean(product.image)

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.4)]">
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        {hasImage ? (
          <>
            <img
              src={product.image}
              alt={product.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            />
            {product.illustrativeImage && (
              <span className="pointer-events-none absolute bottom-2 left-2 rounded-sm bg-white/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-steel shadow-sm">
                Illustrative render
              </span>
            )}
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4">
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-gold-muted/70 bg-white/60 px-4 text-center">
              <ImageIcon size={28} className="text-gold-muted" aria-hidden="true" />
              <span className="text-xs italic text-steel">Image coming soon</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-steel/70">
                Image Pending
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
          <span className="h-px w-4 bg-gold-muted" aria-hidden="true" />
          {product.category}
        </p>
        <h3 className="mt-2 font-display text-lg font-bold text-navy">{product.name}</h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>

        {product.availability && (
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-muted">
            {product.availability}
          </p>
        )}

        <Link
          to={`/products/${product.slug}`}
          aria-label={`View details for ${product.name}`}
          className="mt-5 inline-flex items-center justify-center gap-2 rounded-md border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition-colors duration-300 after:absolute after:inset-0 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
        >
          View Details
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  )
}
