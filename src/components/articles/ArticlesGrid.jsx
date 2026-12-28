import { RotateCcw } from 'lucide-react'
import ArticleCard from './ArticleCard.jsx'
import ArticleFilter from './ArticleFilter.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { articlesData, articleCategories } from '../../data/articlesData.js'

const ALL_ARTICLES = 'All Articles'
const FILTERS = [ALL_ARTICLES, ...articleCategories]

export default function ArticlesGrid({ activeCategory, onCategoryChange, visibleArticles }) {
  const isFiltered = activeCategory !== ALL_ARTICLES

  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          align="left"
          eyebrow="Listing"
          title="All Articles"
          subtitle="Browse all article entries. Use the categories to filter the list."
        />

        <div className="mt-8">
          <ArticleFilter
            categories={FILTERS}
            activeCategory={activeCategory}
            onChange={onCategoryChange}
          />
        </div>

        <p className="mt-6 text-sm text-steel" role="status" aria-live="polite">
          Showing {visibleArticles.length} of {articlesData.length} articles
        </p>

        {visibleArticles.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article, index) => (
              <Reveal key={article.id} delay={index * 0.06} className="h-full">
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-sm border border-dashed border-slate-300 bg-mist p-8 text-center sm:p-10">
            <p className="font-display text-lg font-bold text-navy">
              No articles found in this category.
            </p>
            <p className="mt-2 text-sm text-steel">
              Choose another category or return to all articles.
            </p>
            <button
              type="button"
              onClick={() => onCategoryChange(ALL_ARTICLES)}
              className="mt-5 inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-navy transition-colors duration-300 hover:text-steel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
            >
              <RotateCcw size={15} aria-hidden="true" />
              Show All Articles
            </button>
          </div>
        )}

        <SectionNote theme="light">
          Articles, categories, dates, authors and images are editable placeholders. They do not
          show published company content. Empty fields are hidden.
        </SectionNote>
      </div>
    </section>
  )
}
