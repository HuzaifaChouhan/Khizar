import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { qualityHero } from '../../data/qualityData.js'

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function QualityHero() {
  return (
    <section className="relative flex min-h-[68svh] items-center overflow-hidden bg-navy pb-16 pt-28 text-white sm:min-h-[72svh] lg:pb-24 lg:pt-36">
      <m.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
      >
        <img
          src={qualityHero.image}
          alt={qualityHero.imageAlt}
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </m.div>

      <div className="absolute inset-0 bg-navy/70" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-linear-to-r from-navy via-navy/85 to-navy/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-navy/70"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-12 top-32 hidden h-44 w-44 border-r border-t border-gold/30 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-12 hidden h-24 w-24 border-b border-r border-gold/15 lg:block"
        aria-hidden="true"
      />

      <m.div
        className="container-x relative z-10"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <m.nav variants={item} aria-label="Breadcrumb">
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
              Quality
            </li>
          </ol>
        </m.nav>

        <m.p
          variants={item}
          className="mt-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-xs"
        >
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
          Manufactured With Precision. Delivered With Trust.
        </m.p>

        <m.h1
          variants={item}
          className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          {qualityHero.title}
        </m.h1>

        <m.span
          variants={item}
          className="mt-6 block h-1 w-16 bg-gold"
          aria-hidden="true"
        />

        <m.div variants={item} className="mt-7 max-w-2xl">
          <p className="text-base leading-relaxed text-white/85 sm:text-lg">
            {qualityHero.description}
          </p>
        </m.div>
      </m.div>
    </section>
  )
}
