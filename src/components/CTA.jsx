import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function CTA({
  id = 'contact',
  title = 'Looking for Reliable Industrial Fittings?',
  subtitle = 'Connect with KHIZAR FORGE AND FITTINGS for your industrial product enquiries.',
  quoteTo = '/quote',
  ctaLabel = 'Request a Quote',
}) {
  return (
    <section id={id} className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at top right, rgba(201,162,39,0.22), transparent 45%), linear-gradient(135deg, #0b1628 0%, #132744 50%, #0b1628 100%)',
        }}
      />
      <div className="absolute inset-0 bg-ink/60" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-linear-to-b from-ink via-navy/70 to-ink"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <m.div
        className="container-x relative z-10 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-xs">
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
          Get in Touch
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
        </p>

        <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {subtitle}
          </p>
        )}

        <m.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="mt-9">
          <Link to={quoteTo} className="btn btn-gold group">
            {ctaLabel}
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </m.div>

        <p className="mt-6 text-sm text-white/70">
          Or call us at{' '}
          <a
            href="tel:+919763603638"
            className="font-medium text-white/85 underline-offset-4 transition-colors duration-300 hover:text-gold hover:underline"
          >
            +91 97636 03638
          </a>
        </p>
      </m.div>
    </section>
  )
}
