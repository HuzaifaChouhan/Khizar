import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function TradingCategoryCard({ item }) {
  const hasTypes = item.productTypes?.length > 0

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-navy transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_24px_45px_-22px_rgba(0,0,0,0.65)]">
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
        <span
          className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-navy to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          Trading Division
        </p>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white">
          {item.name}
        </h3>

        {hasTypes ? (
          <ul className="mt-4 flex flex-1 flex-col gap-2">
            {item.productTypes.map((type) => (
              <li key={type} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/70">
                <span
                  className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-gold"
                  aria-hidden="true"
                />
                {type}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 flex-1 text-sm leading-relaxed text-white/70">
            {item.description}
          </p>
        )}

        <Link
          to={item.productTo}
          aria-label={`Explore ${item.name} products`}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-md border border-gold/40 bg-gold/10 px-4 py-2.5 text-sm font-semibold text-gold transition-colors duration-300 after:absolute after:inset-0 hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          Explore Products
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
