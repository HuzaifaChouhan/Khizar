import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList, FileText, Layers, Settings } from 'lucide-react'

const ICONS = [FileText, Layers, Settings, ClipboardList]

export default function TechnicalCategoryCard({ category, index }) {
  const Icon = ICONS[index % ICONS.length]

  return (
    <article className="group relative flex h-full flex-col rounded-sm border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)] sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <span
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-gold/50 bg-gold/15 text-navy transition-colors duration-300 group-hover:bg-gold"
          aria-hidden="true"
        >
          <Icon size={21} />
        </span>
        <span aria-hidden="true" className="text-[11px] font-semibold tracking-[0.22em] text-gold-muted">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <span
        className="mt-5 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-14"
        aria-hidden="true"
      />

      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy">
        {category.name}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
        {category.description}
      </p>

      <Link
        to={category.to}
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-md border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition-colors duration-300 after:absolute after:inset-0 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
      >
        View Products
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </article>
  )
}
