import { ArrowRight, Newspaper } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { blogEmptyState, blogHero } from '../data/blogData.js'

export default function Blog() {
  return (
    <PageLayout>
      <BlogHero />
      <BlogList />
    </PageLayout>
  )
}

// Sections used only on this page.

function BlogHero() {
  return <PageHero {...blogHero} currentPage="Blog" plainDescription />
}

function BlogList() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow="Insights" title="Latest Posts" />

        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-3xl rounded-sm border border-slate-200 bg-white p-8 text-center sm:p-12">
            <span
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-sm border border-gold-muted/40 bg-gold/10 text-gold-muted"
              aria-hidden="true"
            >
              <Newspaper size={24} strokeWidth={1.6} />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold text-navy sm:text-2xl">
              {blogEmptyState.title}
            </h3>
            <span className="mx-auto mt-4 block h-0.5 w-8 bg-gold" aria-hidden="true" />
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-steel sm:text-base">
              {blogEmptyState.description}
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              {blogEmptyState.links.map((link, index) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={
                    index === 0
                      ? 'btn btn-gold group w-full sm:w-auto'
                      : 'btn border border-navy/15 bg-white text-navy transition-colors duration-300 hover:border-gold hover:bg-gold w-full sm:w-auto'
                  }
                >
                  {link.label}
                  {index === 0 && (
                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}