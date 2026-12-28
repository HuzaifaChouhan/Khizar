export default function ArticleFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3" role="group" aria-label="Filter articles by category">
      {categories.map((category) => {
        const isActive = category === activeCategory

        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={`rounded-md border px-4 py-2.5 text-sm font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted ${
              isActive
                ? 'border-gold bg-gold text-navy'
                : 'border-navy/15 bg-white text-navy hover:border-gold hover:text-navy'
            }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}
