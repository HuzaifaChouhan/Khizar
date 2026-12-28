export default function ProductFilters({
  categories,
  counts,
  activeCategory,
  onChange,
  label = 'Filter by Category',
  resetLabel = 'category',
}) {
  return (
    <div role="group" aria-label={label}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">{label}</p>
      <div className="-mx-1 mt-2 flex flex-nowrap gap-2 overflow-x-auto px-1 py-1.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {categories.map((category) => {
          const isActive = activeCategory === category
          const count = counts?.[category]
          const countLabel =
            count !== undefined
              ? `${category}, ${count} ${count === 1 ? 'product' : 'products'}`
              : category

          return (
            <button
              key={category}
              type="button"
              onClick={() => onChange(category)}
              aria-pressed={isActive}
              aria-label={countLabel}
              className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md border px-3.5 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted ${
                isActive
                  ? 'border-gold bg-gold font-semibold text-navy'
                  : 'border-slate-200 bg-white text-steel hover:border-gold/70 hover:text-navy'
              }`}
            >
              {category}
              {count !== undefined && (
                <span
                  aria-hidden="true"
                  className={`ml-1.5 text-xs font-semibold tabular-nums ${
                    isActive ? 'text-navy/70' : 'text-steel/70'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
