import { m } from 'framer-motion'
import { Eye, Target } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { missionVision } from '../../data/aboutData.js'

const ICONS = {
  mission: Target,
  vision: Eye,
}

export default function MissionVision() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x">
        <SectionHeading
          theme="dark"
          eyebrow={missionVision.eyebrow}
          title={missionVision.title}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {missionVision.items.map((item, index) => {
            const Icon = ICONS[item.id] ?? Target
            const isLight = index === 0

            return (
              <Reveal key={item.id} delay={index * 0.1} className="h-full">
                <m.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex h-full flex-col overflow-hidden rounded-sm p-7 sm:p-9 lg:p-10 ${
                    isLight
                      ? 'bg-white text-navy shadow-[0_24px_50px_-24px_rgba(0,0,0,0.5)]'
                      : 'border border-white/10 bg-navy-2 text-white'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute right-5 top-2 font-display text-7xl font-extrabold leading-none ${
                      isLight ? 'text-navy/[0.06]' : 'text-white/[0.06]'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`absolute inset-x-0 top-0 h-[3px] ${
                      isLight ? 'bg-gold' : 'bg-gold/70'
                    }`}
                    aria-hidden="true"
                  />

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-sm border ${
                      isLight
                        ? 'border-gold-muted/50 bg-gold/10 text-gold-muted'
                        : 'border-gold/40 bg-gold/10 text-gold'
                    }`}
                  >
                    <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <h3
                    className={`mt-6 font-display text-xl font-bold sm:text-2xl ${
                      isLight ? 'text-navy' : 'text-white'
                    }`}
                  >
                    {item.label}
                  </h3>
                  <span className="mt-4 block h-0.5 w-10 bg-gold" aria-hidden="true" />

                  <p
                    className={`mt-6 text-base leading-[1.8] ${
                      isLight ? 'text-steel/85' : 'text-white/80'
                    }`}
                  >
                    {item.content}
                  </p>
                </m.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
