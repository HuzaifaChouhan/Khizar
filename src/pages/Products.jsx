import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, RotateCcw } from 'lucide-react'
import PageLayout from '../components/PageLayout.jsx'
import CTA from '../components/CTA.jsx'
import ProductsHero from '../components/products/ProductsHero.jsx'
import CatalogueIntro from '../components/products/CatalogueIntro.jsx'
import ProductSearch from '../components/products/ProductSearch.jsx'
import ProductFilters from '../components/products/ProductFilters.jsx'
import ProductSort from '../components/products/ProductSort.jsx'
import ProductGrid from '../components/products/ProductGrid.jsx'
import ProductEmptyState from '../components/products/ProductEmptyState.jsx'
import ProductCategoryCard from '../components/products/ProductCategoryCard.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { productEnquiryMessage, productsData } from '../data/productsData.js'
import {
  PRODUCT_DIVISIONS,
  getCategoryByName,
  productCategories,
} from '../data/productCategories.js'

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
