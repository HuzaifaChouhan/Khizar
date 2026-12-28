import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ClipboardCheck,
  FileCheck,
  Layers,
  ShieldCheck,
  Thermometer,
} from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { additionalIndustryInfo } from '../../data/industriesData.js'

const ICONS = {
  layers: Layers,
  thermometer: Thermometer,
  clipboard: ClipboardCheck,
  filecheck: FileCheck,
  shield: ShieldCheck,
}

export default function AdditionalIndustryInfo() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={additionalIndustryInfo.eyebrow}
          title={additionalIndustryInfo.title}
          subtitle={additionalIndustryInfo.subtitle}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {additionalIndustryInfo.items.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Layers

            return (
              <Reveal key={item.id} delay={index * 0.05} className="h-full">
                <article className="flex h-full flex-col rounded-sm border border-slate-200 bg-mist/60 p-6 sm:p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-gold/40 bg-gold/20 text-navy">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel/80">{item.description}</p>
                </article>
              </Reveal>
            )
          })}

          <Reveal delay={0.25} className="h-full">
            <article className="relative flex h-full flex-col overflow-hidden rounded-sm bg-navy p-6 text-white sm:p-7">
              <span
                className="absolute inset-x-0 top-0 h-[3px] bg-gold"
                aria-hidden="true"
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                Quality &amp; Compliance
              </p>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                Review Quality &amp; Certificates
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                See our quality approach and the certificates available for review.
              </p>
              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-6">
                <Link
                  to="/quality"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  Quality
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  to="/certificates"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  Certificates
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-9 max-w-4xl border-l-2 border-gold pl-4 text-sm leading-relaxed text-steel/75 sm:pl-5">
            {additionalIndustryInfo.disclaimer}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
