import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import { industriesIntro } from '../../data/industriesData.js'

export default function IndustriesIntro() {
  return (
    <section className="border-b border-slate-100 bg-white py-16 md:py-20 lg:py-24">
      <div className="container-x grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
              {industriesIntro.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-4xl">
              {industriesIntro.title}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <span className="mt-5 block h-1 w-12 bg-gold" aria-hidden="true" />
          </Reveal>
        </div>

        <Reveal delay={0.14} className="lg:col-span-8">
          <div className="space-y-4 text-base leading-relaxed text-steel/85 sm:text-lg">
            {industriesIntro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
              Product range
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {industriesIntro.productRange.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-mist/70 px-3 py-1.5 text-xs font-semibold text-navy transition-colors duration-300 hover:border-gold hover:bg-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted sm:text-[13px]"
                  >
                    {item.label}
                    <ArrowRight
                      size={13}
                      aria-hidden="true"
                      className="text-gold-muted transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-3xl text-xs leading-relaxed text-steel/70 sm:text-sm">
              {industriesIntro.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
