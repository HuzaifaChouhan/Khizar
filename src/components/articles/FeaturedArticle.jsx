import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, User } from 'lucide-react'
import PlaceholderText from '../PlaceholderText.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { featuredArticle } from '../../data/articlesData.js'

export default function FeaturedArticle() {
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
