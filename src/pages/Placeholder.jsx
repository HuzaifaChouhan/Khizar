import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import PageLayout from '../components/PageLayout.jsx'

const PAGES = {
  infrastructure: {
    title: 'Infrastructure',
    description: 'A detailed infrastructure page is planned for the next phase of the website.',
  },
}

const FALLBACK = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist or may have moved.',
  missing: true,
}

export default function Placeholder() {
  const { page } = useParams()
  const content = PAGES[page] ?? FALLBACK

  return (
    <PageLayout>
      <section className="relative flex min-h-[72svh] items-center overflow-hidden bg-navy pb-24 pt-36 text-white md:pb-32 md:pt-40">
        <div
          className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-1/2 hidden h-96 w-96 -translate-y-1/2 border border-gold/15 lg:block"
          aria-hidden="true"
        />

        <div className="container-x relative z-10">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-xs">
            <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
            KHIZAR FORGE AND FITTINGS
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            {content.title}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {content.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link to="/" className="btn btn-gold group">
              Back to Home
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            {content.missing && (
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                View Products
              </Link>
            )}
            <a
              href="tel:+919763603638"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors duration-300 hover:text-gold"
            >
              <Phone size={16} className="text-gold" aria-hidden="true" />
              +91 97636 03638
            </a>
            <a
              href="mailto:sales@khizarfittings.com"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors duration-300 hover:text-gold"
            >
              <Mail size={16} className="text-gold" aria-hidden="true" />
              sales@khizarfittings.com
            </a>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
