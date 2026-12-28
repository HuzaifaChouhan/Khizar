import { RotateCcw, SearchX } from 'lucide-react'

export default function ProductEmptyState({ onClear }) {
  return (
    <div className="mt-8 flex flex-col items-center rounded-sm border border-dashed border-slate-300 bg-white px-6 py-16 text-center sm:py-20">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-mist text-steel">
        <SearchX size={26} aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold text-navy sm:text-2xl">
        No products found.
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
        Try a different search or clear the filters to see all products.
      </p>
      <button type="button" onClick={onClear} className="btn btn-dark group mt-7">
        <RotateCcw
          size={16}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-rotate-45"
        />
        Clear Filters
      </button>
    </div>
  )
}
