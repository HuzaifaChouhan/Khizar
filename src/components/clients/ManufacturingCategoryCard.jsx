import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function ManufacturingCategoryCard({ item }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.4)]">
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold leading-snug text-navy">
          {item.name}
        </h3>

        <ul className="mt-4 flex flex-1 flex-col gap-2">
          {item.productTypes.map((type) => (
            <li key={type} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
              <span
                className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-gold"
                aria-hidden="true"
              />
              {type}
            </li>
          ))}
        </ul>

        <Link
          to={item.productTo}
          aria-label={`Explore ${item.name} products`}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-md border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition-colors duration-300 after:absolute after:inset-0 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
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
