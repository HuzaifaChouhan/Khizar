import { ChevronDown } from 'lucide-react'

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name-asc', label: 'Product Name: A–Z' },
  { value: 'name-desc', label: 'Product Name: Z–A' },
]

export default function ProductSort({ value, onChange }) {
  return (
    <div>
      <label
        htmlFor="product-sort"
        className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.2em] text-steel"
      >
        Sort by
      </label>
      <div className="relative sm:w-60">
        <select
          id="product-sort"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-md border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-medium text-navy transition-colors duration-300 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-steel"
        />
      </div>
    </div>
  )
}
