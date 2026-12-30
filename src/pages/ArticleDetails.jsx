import { ArrowLeft, ArrowRight, Calendar, User } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb.jsx'
import PageLayout from '../components/PageLayout.jsx'
import PlaceholderText from '../components/PlaceholderText.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ArticleCard from '../components/articles/ArticleCard.jsx'
import ArticlesCTA from '../components/articles/ArticlesCTA.jsx'
import { getArticleBySlug, getRelatedArticles } from '../data/articlesData.js'

export default function ArticleDetails() {
  const { slug } = useParams()
  const article = getArticleBySlug(slug)

  if (!article) {
    return (
      <PageLayout>
        <section className="flex min-h-[72svh] items-center bg-mist pb-24 pt-36 md:pb-32 md:pt-40">
          <div className="container-x text-center">
            <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
              KHIZAR FORGE AND FITTINGS
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
            </p>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Article Not Found
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-steel/80">
              The article you are looking for does not exist or may have moved.
            </p>
            <Link to="/articles" className="btn btn-dark group mt-8">
              Back to Articles
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>
      </PageLayout>
    )
  }

  const hasMeta = article.date || article.author

  return (
    <PageLayout>
      <section className="bg-mist pb-16 pt-28 md:pb-20 md:pt-32 lg:pt-36">
        <div className="container-x">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'Articles', to: '/articles' },
              { label: article.title },
            ]}
          />

          <div className="mx-auto mt-8 max-w-4xl text-center lg:mt-10">
            {article.category && (
              <Reveal>
                <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
                  <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
                  {article.category}
                  <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
                </p>
              </Reveal>
            )}

            <Reveal delay={0.08}>
              <h1 className="mt-4">
                <PlaceholderText size="heading" className="px-3 py-2">
                  {article.title}
                </PlaceholderText>
              </h1>
            </Reveal>

            {hasMeta && (
              <Reveal delay={0.14}>
                <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-steel">
                  {article.date && (
                    <li className="flex items-center gap-1.5">
                      <Calendar size={15} className="text-gold-muted" aria-hidden="true" />
                      {article.date}
                    </li>
                  )}
                  {article.author && (
                    <li className="flex items-center gap-1.5">
                      <User size={15} className="text-gold-muted" aria-hidden="true" />
                      {article.author}
                    </li>
                  )}
                </ul>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.12} className="mx-auto mt-10 max-w-5xl">
            <figure className="relative overflow-hidden rounded-sm border border-slate-200 bg-navy shadow-[0_28px_60px_-24px_rgba(11,22,40,0.35)]">
              <img
                src={article.image}
                alt={article.imageAlt}
                fetchPriority="high"
                className="aspect-[16/9] w-full object-cover"
              />
              <figcaption className="sr-only">Article image</figcaption>
            </figure>
            <p className="mt-4 text-xs text-slate-500">
              Industrial image shown for illustration. This is an editable placeholder article.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20 lg:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <div className="border-l-2 border-gold pl-5 sm:pl-6">
                <PlaceholderText size="lg">{article.content}</PlaceholderText>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 border-t border-slate-200 pt-8">
                <Link to="/articles" className="btn btn-dark group">
                  <ArrowLeft
                    size={17}
                    aria-hidden="true"
                    className="text-gold transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  Back to Articles
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <RelatedArticles article={article} />
      <ArticlesCTA />
    </PageLayout>
  )
}

// Sections used only on this page.

function RelatedArticles({ article }) {
  const related = getRelatedArticles(article, 3)

  if (!related.length) return null

  return (
    <section className="bg-mist py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Explore More" title="Related Articles" />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <ArticleCard article={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}