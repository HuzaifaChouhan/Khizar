import { Check, Droplets, Factory, Flame, Zap } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { industrySectors } from '../../data/industriesData.js'

const ICONS = {
  zap: Zap,
  flame: Flame,
  factory: Factory,
  droplets: Droplets,
}

export default function IndustrySectors() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/4 hidden h-80 w-80 border border-gold/15 lg:block"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          theme="dark"
          eyebrow={industrySectors.eyebrow}
          title={industrySectors.title}
          subtitle={industrySectors.subtitle}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:gap-6">
          {industrySectors.groups.map((group, index) => {
            const Icon = ICONS[group.icon] ?? Zap

            return (
              <Reveal key={group.id} delay={index * 0.07} className="h-full">
                <article className="group flex h-full flex-col rounded-sm border border-white/10 bg-white/[0.04] p-6 transition-colors duration-300 hover:border-gold/50 hover:bg-white/[0.07] sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm border border-gold/40 bg-gold/10 text-gold">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.24em] text-white/35">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{group.description}</p>

                  <ul className="mt-6 grid gap-2.5 border-t border-white/10 pt-5 sm:grid-cols-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-white/85">
                        <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
