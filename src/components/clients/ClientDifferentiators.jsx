import {
  BadgeCheck,
  Factory,
  FileCheck,
  Layers,
  Quote,
  Truck,
  Users,
} from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { clientDifferentiators } from '../../data/clientsData.js'

const ICONS = {
  badge: BadgeCheck,
  factory: Factory,
  layers: Layers,
  file: FileCheck,
  truck: Truck,
  users: Users,
}

export default function ClientDifferentiators() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          theme="dark"
          eyebrow={clientDifferentiators.eyebrow}
          title={clientDifferentiators.title}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:gap-5">
          {clientDifferentiators.items.map((item, index) => {
            const Icon = ICONS[item.icon] ?? BadgeCheck

            return (
              <Reveal key={item.id} delay={index * 0.07} className="h-full">
                <article className="group relative flex h-full items-start gap-4 overflow-hidden rounded-sm border border-white/10 bg-navy p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_24px_45px_-22px_rgba(0,0,0,0.65)] sm:p-6">
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-gold/10 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-navy"
                  >
                    <Icon size={20} strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold leading-snug text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.12}>
          <figure className="relative mt-12 overflow-hidden rounded-sm border border-gold/30 bg-navy p-6 sm:mt-16 sm:p-8 lg:p-10">
            <Quote
              size={40}
              className="text-gold/40"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <blockquote className="mt-4 max-w-4xl font-display text-xl font-bold leading-snug text-white sm:text-2xl">
              “{clientDifferentiators.statement}”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold sm:text-xs">
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
              {clientDifferentiators.tagline}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
