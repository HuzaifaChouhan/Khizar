import { ArrowRight, ChevronDown, Image as ImageIcon, RotateCcw, Search, SearchX, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CTA from '../components/CTA.jsx'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ProductGrid from '../components/products/ProductGrid.jsx'
import { PRODUCT_DIVISIONS, getCategoryByName, productCategories } from '../data/productCategories.js'
import { catalogueIntro, productEnquiryMessage, productsData, productsHero } from '../data/productsData.js'

const ALL_PRODUCTS = 'All Products'
const ALL_SUBCATEGORIES = 'All Subcategories'
const INITIAL_VISIBLE = 12

const CATEGORIES = [ALL_PRODUCTS, ...productCategories.map((category) => category.name)]

// Real product count for each category chip, derived from the catalogue data.
const CATEGORY_COUNTS = {
  [ALL_PRODUCTS]: productsData.length,
  ...Object.fromEntries(
    productCategories.map((category) => [
      category.name,
      productsData.filter((product) => product.category === category.name).length,
    ]),
  ),
}

// Categories grouped by official business division. Categories with an
// unconfirmed division sit under a neutral heading, not a division claim.
const DIVISION_GROUPS = PRODUCT_DIVISIONS.map((division) => {
  const isUnconfirmed = division.id === 'unconfirmed'

  return {
    id: division.id,
    name: isUnconfirmed ? 'Product Range' : division.name,
    description: isUnconfirmed ? null : division.description,
    categories: productCategories.filter((category) => category.division === division.id),
  }
}).filter((group) => group.categories.length > 0)

const divisionRank = (product) => {
  const divisionId = product.division || getCategoryByName(product.category)?.division
  const index = PRODUCT_DIVISIONS.findIndex((division) => division.id === divisionId)
  return index === -1 ? PRODUCT_DIVISIONS.length : index
}

export default function Products() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(ALL_PRODUCTS)
  const [activeSubcategory, setActiveSubcategory] = useState(ALL_SUBCATEGORIES)
  const [sortBy, setSortBy] = useState('default')
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE)

  // Subcategories are derived from the product data for the selected category.
  // No subcategory filter is offered while "All Products" is selected.
  const subcategoryOptions = useMemo(() => {
    if (activeCategory === ALL_PRODUCTS) return []

    const source = productsData.filter((product) => product.category === activeCategory)
    return [...new Set(source.map((product) => product.subcategory).filter(Boolean))]
  }, [activeCategory])

  const showSubcategoryFilter =
    activeCategory !== ALL_PRODUCTS && subcategoryOptions.length > 0

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    const filtered = productsData.filter((product) => {
      const matchesCategory =
        activeCategory === ALL_PRODUCTS || product.category === activeCategory
      const matchesSubcategory =
        activeSubcategory === ALL_SUBCATEGORIES || product.subcategory === activeSubcategory
      const matchesQuery =
        !normalizedQuery ||
        [product.name, product.category, product.subcategory].some((value) =>
          (value || '').toLowerCase().includes(normalizedQuery),
        )

      return matchesCategory && matchesSubcategory && matchesQuery
    })

    if (sortBy === 'name-asc') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === 'name-desc') {
      return [...filtered].sort((a, b) => b.name.localeCompare(a.name))
    }
    // Default view lists the manufacturing division first, then trading.
    return [...filtered].sort((a, b) => divisionRank(a) - divisionRank(b))
  }, [query, activeCategory, activeSubcategory, sortBy])

  const visibleProducts = filteredProducts.slice(0, visibleCount)

  // Category names also match the search box, including categories that have
  // no individual products listed yet.
  const matchingCategories = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return []
    return productCategories.filter(
      (category) =>
        category.name.toLowerCase().includes(normalizedQuery) ||
        category.slug.toLowerCase().includes(normalizedQuery),
    )
  }, [query])

  const hasActiveFilters =
    query.trim() !== '' ||
    activeCategory !== ALL_PRODUCTS ||
    activeSubcategory !== ALL_SUBCATEGORIES

  const handleQueryChange = (value) => {
    setQuery(value)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setActiveSubcategory(ALL_SUBCATEGORIES)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const handleSubcategoryChange = (subcategory) => {
    setActiveSubcategory(subcategory)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const handleSortChange = (value) => {
    setSortBy(value)
    setVisibleCount(INITIAL_VISIBLE)
  }

  const clearFilters = () => {
    setQuery('')
    setActiveCategory(ALL_PRODUCTS)
    setActiveSubcategory(ALL_SUBCATEGORIES)
    setSortBy('default')
    setVisibleCount(INITIAL_VISIBLE)
  }

  return (
    <PageLayout>
      <ProductsHero />
      <CatalogueIntro />

      <section className="border-t border-slate-100 bg-white py-20 md:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Categories"
            title="Product Categories"
            subtitle="Browse the catalogue by product category."
          />

          <div className="mt-12 space-y-14 lg:mt-16 lg:space-y-16">
            {DIVISION_GROUPS.map((group) => (
              <div key={group.id}>
                <div className="border-l-2 border-gold pl-4 sm:pl-5">
                  <h3 className="font-display text-xl font-bold leading-snug text-navy sm:text-2xl">
                    {group.name}
                  </h3>
                  {group.description && (
                    <p className="mt-1.5 text-sm leading-relaxed text-steel">
                      {group.description}
                    </p>
                  )}
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {group.categories.map((category, index) => {
                    const productCount = productsData.filter(
                      (product) => product.category === category.name,
                    ).length

                    return (
                      <Reveal key={category.id} delay={index * 0.04} className="h-full">
                        <ProductCategoryCard category={category} productCount={productCount} />
                      </Reveal>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="product-catalogue" className="bg-mist py-20 md:py-28 lg:py-32">
        <div className="container-x">
          <h2 className="sr-only">Product Catalogue</h2>

          <div className="rounded-sm border border-slate-200 bg-white p-5 sm:p-6 lg:p-8">
            <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
              <ProductSearch value={query} onChange={handleQueryChange} onClear={() => handleQueryChange('')} />
              <ProductSort value={sortBy} onChange={handleSortChange} />
            </div>
            <div className="mt-6 space-y-5 border-t border-slate-200 pt-6">
              <ProductFilters
                categories={CATEGORIES}
                counts={CATEGORY_COUNTS}
                activeCategory={activeCategory}
                onChange={handleCategoryChange}
              />
              {showSubcategoryFilter && (
                <ProductFilters
                  categories={[ALL_SUBCATEGORIES, ...subcategoryOptions]}
                  activeCategory={activeSubcategory}
                  onChange={handleSubcategoryChange}
                  label={`Filter by Subcategory — ${activeCategory}`}
                />
              )}
            </div>
          </div>

          {matchingCategories.length > 0 && (
            <div className="mt-8 rounded-sm border border-slate-200 bg-white p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                Matching Categories
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {matchingCategories.map((category) => (
                  <Link
                    key={category.id}
                    to={`/products/category/${category.slug}`}
                    className="inline-flex items-center gap-2 rounded-md border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy transition-colors duration-300 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
                  >
                    {category.name}
                    <ArrowRight size={15} aria-hidden="true" className="text-gold-muted" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-steel" role="status" aria-live="polite">
              Showing {visibleProducts.length} of {filteredProducts.length} products
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm font-semibold text-navy transition-colors duration-300 hover:text-steel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
              >
                <RotateCcw size={15} aria-hidden="true" />
                Clear Filters
              </button>
            )}
          </div>

          {visibleProducts.length > 0 ? (
            <>
              <ProductGrid products={visibleProducts} />

              {visibleProducts.length < filteredProducts.length && (
                <div className="mt-10 flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((count) => count + INITIAL_VISIBLE)}
                    className="btn btn-dark group"
                  >
                    Load More Products
                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className="text-gold transition-transform duration-300 group-hover:translate-y-0.5"
                    />
                  </button>
                  <p className="mt-3 text-xs text-steel">
                    {filteredProducts.length - visibleProducts.length} more products available
                  </p>
                </div>
              )}
            </>
          ) : (
            <ProductEmptyState onClear={clearFilters} />
          )}
        </div>
      </section>

      <CTA
        id="products-cta"
        title="Looking for a Specific Product?"
        subtitle={productEnquiryMessage}
      />
    </PageLayout>
  )
}

// Sections used only on this page.

function ProductsHero() {
  return (
    <PageHero
      title={productsHero.title}
      description={productsHero.description}
      image={productsHero.image}
      imageAlt={productsHero.imageAlt}
      currentPage="Products"
      label="Our Products"
      plainDescription
    />
  )
}

function CatalogueIntro() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading align="left" eyebrow={catalogueIntro.eyebrow} title={catalogueIntro.title} />
        </div>
        <Reveal delay={0.16} className="lg:col-span-7 lg:pt-9">
          <div className="border-l-2 border-gold pl-5 sm:pl-6">
            <p className="text-base leading-relaxed text-steel/85 sm:text-lg">
              {catalogueIntro.content}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ProductCategoryCard({ category, productCount }) {
  // Categories with an unconfirmed division keep the availability-on-enquiry
  // label even when product entries are listed.
  const countLabel =
    category.division === 'unconfirmed'
      ? 'Enquire for Availability'
      : productCount > 0
        ? `${productCount} ${productCount === 1 ? 'Product' : 'Products'}`
        : 'Enquire for Availability'
  const hasImage = Boolean(category.image)

  return (
    <Link
      to={`/products/category/${category.slug}`}
      aria-label={
        productCount > 0
          ? `View ${category.name} category, ${productCount} products`
          : `View ${category.name} category`
      }
      className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
    >
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        {hasImage ? (
          <>
            <img
              src={category.image}
              alt={category.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            />
            {category.illustrativeImage && (
              <span className="pointer-events-none absolute bottom-2 left-2 rounded-sm bg-white/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-steel shadow-sm">
                Illustrative render
              </span>
            )}
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4">
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-gold-muted/70 bg-white/60 px-4 text-center">
              <ImageIcon size={28} className="text-gold-muted" aria-hidden="true" />
              <span className="text-xs italic text-steel">[Category Image]</span>
              <span className="text-[10px] uppercase tracking-[0.18em] text-steel/70">
                Image Pending
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-navy">
          {category.name}
        </h3>
        <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-steel">
          {countLabel}
        </p>
        {category.description && (
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {category.description}
          </p>
        )}

        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-navy">
          {productCount > 0 ? 'View Products' : 'View Category'}
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="text-gold-muted transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  )
}

function ProductSearch({ value, onChange, onClear }) {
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

const SORT_OPTIONS = [
  { value: 'default', label: 'Default' },
  { value: 'name-asc', label: 'Product Name: A–Z' },
  { value: 'name-desc', label: 'Product Name: Z–A' },
]

function ProductSort({ value, onChange }) {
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

function ProductFilters({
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

function ProductEmptyState({ onClear }) {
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