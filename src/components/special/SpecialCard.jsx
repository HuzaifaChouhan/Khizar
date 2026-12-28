import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PlaceholderText from '../PlaceholderText.jsx'

export default function SpecialCard({ item }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.4)]">
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {item.category && (
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
            <span className="h-px w-4 bg-gold-muted" aria-hidden="true" />
            {item.category}
          </p>
        )}

        <h3 className="mt-3">
          <PlaceholderText size="title" className="px-2.5 py-1">
            {item.name}
          </PlaceholderText>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
          <PlaceholderText size="body">{item.description}</PlaceholderText>
        </p>

        {item.cta && (
          <Link
            to={item.cta.to}
            aria-label={`${item.cta.label} for ${item.name}`}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-md border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition-colors duration-300 after:absolute after:inset-0 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
          >
            {item.cta.label}
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        )}
      </div>
    </article>
  )
}
