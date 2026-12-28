import { Search, X } from 'lucide-react'

export default function ProductSearch({ value, onChange, onClear }) {
  return (
    <form role="search" onSubmit={(event) => event.preventDefault()}>
      <label
        htmlFor="product-search"
        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-steel"
      >
        Search Products
      </label>
      <div className="relative">
        <Search
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-steel/60"
        />
        <input
          id="product-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search products..."
          autoComplete="off"
          className="w-full rounded-md border border-slate-200 bg-white py-3 pl-11 pr-11 text-sm text-navy placeholder:text-slate-400 transition-colors duration-300 [&::-webkit-search-cancel-button]:appearance-none focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
        />
        {value && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-steel transition-colors duration-300 hover:bg-mist hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>
    </form>
  )
}
