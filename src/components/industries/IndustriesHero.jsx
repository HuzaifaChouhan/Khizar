import { Link } from 'react-router-dom'
import { ArrowDown, ChevronRight } from 'lucide-react'
import { industriesHero } from '../../data/industriesData.js'

export default function IndustriesHero() {
  return (
    <section className="relative flex min-h-[62svh] items-center overflow-hidden bg-ink pb-16 pt-32 text-white sm:min-h-[66svh] sm:pb-20 sm:pt-36 lg:min-h-[70svh] lg:pb-28 lg:pt-40">
      <div className="absolute inset-0">
        <img
          src={industriesHero.image}
          alt={industriesHero.imageAlt}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-ink/65" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-linear-to-r from-ink/95 via-ink/65 to-ink/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-ink/70"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/70 sm:text-sm">
            <li>
              <Link
                to="/"
                className="rounded-sm transition-colors duration-300 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="text-gold">
              Industries
            </li>
          </ol>
        </nav>

        <p className="mt-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-xs">
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
          {industriesHero.eyebrow}
        </p>

        <h1 className="mt-4 max-w-5xl font-display text-[2.3rem] font-extrabold leading-[1.07] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.1rem]">
          {industriesHero.title}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
          {industriesHero.description}
        </p>

        <div className="mt-9">
          <a href={`#${industriesHero.ctaTarget}`} className="btn btn-gold group">
            {industriesHero.ctaLabel}
            <ArrowDown
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
