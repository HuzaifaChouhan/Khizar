import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import PlaceholderText from './PlaceholderText.jsx'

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

/**
 * Shared inner-page hero with a breadcrumb, gold label, title and description.
 * Set plainDescription to show the description as normal text instead of a placeholder box.
 */
export default function PageHero({
  title,
  description,
  image,
  imageAlt,
  currentPage,
  label = 'Manufactured With Precision. Delivered With Trust.',
  plainDescription = false,
}) {
  return (
    <section className="relative flex min-h-[62svh] items-center overflow-hidden bg-ink pb-16 pt-28 text-white sm:min-h-[66svh] lg:pb-24 lg:pt-36">
      <m.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
      >
        <img
          src={image}
          alt={imageAlt}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </m.div>

      <div className="absolute inset-0 bg-ink/65" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-linear-to-r from-ink/95 via-ink/60 to-ink/20"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-ink/70"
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
              {currentPage}
            </li>
          </ol>
        </m.nav>

        <m.p
          variants={item}
          className="mt-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-xs"
        >
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
          {label}
        </m.p>

        <m.h1
          variants={item}
          className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          {title}
        </m.h1>

        <m.div variants={item} className="mt-7 max-w-2xl">
          {plainDescription ? (
            <p className="text-base leading-relaxed text-white/80 sm:text-lg">{description}</p>
          ) : (
            <PlaceholderText theme="dark" size="lg">
              {description}
            </PlaceholderText>
          )}
        </m.div>
      </m.div>
    </section>
  )
}
