import { ArrowRight, Calendar, RotateCcw, User } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import PlaceholderText from '../components/PlaceholderText.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import SectionNote from '../components/SectionNote.jsx'
import ArticleCard from '../components/articles/ArticleCard.jsx'
import ArticlesCTA from '../components/articles/ArticlesCTA.jsx'
import { articleCategories, articlesData, articlesHero, articlesIntro, featuredArticle } from '../data/articlesData.js'

const ALL_ARTICLES = 'All Articles'

export default function Articles() {
  const [activeCategory, setActiveCategory] = useState(ALL_ARTICLES)

  const visibleArticles = useMemo(() => {
    if (activeCategory === ALL_ARTICLES) return articlesData
    return articlesData.filter((article) => article.category === activeCategory)
  }, [activeCategory])

  return (
    <PageLayout>
      <ArticlesHero />
      <ArticlesIntro />
      <FeaturedArticle />
      <ArticlesGrid
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        visibleArticles={visibleArticles}
      />
      <ArticlesCTA />
    </PageLayout>
  )
}

// Sections used only on this page.

function ArticlesHero() {
  return <PageHero {...articlesHero} currentPage="Articles" />
}

function ArticlesIntro() {
  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="container-x flex flex-col items-center text-center">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
            <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
            {articlesIntro.eyebrow}
            <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="mt-4 max-w-3xl">
            <PlaceholderText size="heading" className="px-3 py-2">
              {articlesIntro.title}
            </PlaceholderText>
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl">
            <PlaceholderText size="lg">{articlesIntro.description}</PlaceholderText>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function FeaturedArticle() {
  return (
    <section className="bg-mist py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Featured" title="Featured Article" />

        <Reveal delay={0.1}>
          <article className="group mt-12 grid overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:border-gold/70 hover:shadow-[0_28px_55px_-28px_rgba(11,22,40,0.45)] lg:mt-14 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden bg-navy lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.imageAlt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <span
                className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-4 left-4 inline-block rounded-sm border border-dashed border-gold/60 bg-ink/80 px-3 py-1.5 text-xs italic text-gold backdrop-blur-sm"
              >
                [Featured Article Image]
              </span>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10 xl:p-12">
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                <span className="h-px w-5 bg-gold-muted" aria-hidden="true" />
                {featuredArticle.category}
              </p>

              <h3 className="mt-4">
                <PlaceholderText size="heading" className="px-3 py-2">
                  {featuredArticle.title}
                </PlaceholderText>
              </h3>

              <p className="mt-4">
                <PlaceholderText size="lg">{featuredArticle.description}</PlaceholderText>
              </p>

              {(featuredArticle.date || featuredArticle.author) && (
                <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-5 text-sm text-steel">
                  {featuredArticle.date && (
                    <li className="flex items-center gap-1.5">
                      <Calendar size={15} className="text-gold-muted" aria-hidden="true" />
                      {featuredArticle.date}
                    </li>
                  )}
                  {featuredArticle.author && (
                    <li className="flex items-center gap-1.5">
                      <User size={15} className="text-gold-muted" aria-hidden="true" />
                      {featuredArticle.author}
                    </li>
                  )}
                </ul>
              )}

              <div className="mt-7">
                <Link
                  to={`/articles/${featuredArticle.slug}`}
                  className="btn btn-gold group/btn w-full sm:w-auto"
                >
                  Read Article
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover/btn:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

const FILTERS = [ALL_ARTICLES, ...articleCategories]

function ArticlesGrid({ activeCategory, onCategoryChange, visibleArticles }) {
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

function ArticleFilter({ categories, activeCategory, onChange }) {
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