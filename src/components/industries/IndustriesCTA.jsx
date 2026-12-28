import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import { industriesCta } from '../../data/industriesData.js'

export default function IndustriesCTA() {
  return (
    <section id="industries-cta" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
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

      <Reveal className="container-x relative z-10 flex flex-col items-center text-center">
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-xs">
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
          {industriesCta.eyebrow}
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
        </p>

        <h2 className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
          {industriesCta.title}
        </h2>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
          {industriesCta.description}
        </p>

        <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3.5 sm:w-auto sm:flex-row sm:items-center">
          {industriesCta.actions.map((action) => (
            <Link
              key={action.label}
              to={action.to}
              className={`${
                action.style === 'gold' ? 'btn btn-gold group' : 'btn btn-outline-light'
              } w-full sm:w-auto`}
            >
              {action.label}
              {action.style === 'gold' && (
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              )}
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
