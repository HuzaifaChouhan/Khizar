import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ArrowRight, Circle, CircleDot, Diamond, Eye, Hexagon, Octagon, Plus, Square, Target, Triangle } from 'lucide-react'
import CTA from '../components/CTA.jsx'
import FramedImage from '../components/FramedImage.jsx'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import {
  aboutHero,
  additionalInfo,
  capabilities,
  companyOverview,
  coreValues,
  missionVision,
  whoWeAre,
} from '../data/aboutData.js'

export default function About() {
  return (
    <PageLayout>
      <PageHero {...aboutHero} currentPage="About Us" plainDescription />
      <WhoWeAre />
      <CompanyOverview />
      <MissionVision />
      <CompanyCapabilities />
      <CoreValues />
      <CompanyInformation />

      <section className="border-t border-slate-100 bg-white py-16 md:py-20">
        <div className="container-x">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Explore Khizar Forge and Fittings
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/products" className="btn btn-dark group">
              View Industrial Piping Products
              <ArrowRight size={17} aria-hidden="true" className="text-gold" />
            </Link>
            <Link
              to="/quality"
              className="btn border border-navy/15 bg-white text-navy transition-colors duration-300 hover:border-gold hover:bg-gold"
            >
              Quality Assurance
            </Link>
            <Link
              to="/certificates"
              className="btn border border-navy/15 bg-white text-navy transition-colors duration-300 hover:border-gold hover:bg-gold"
            >
              Certificates &amp; Registrations
            </Link>
            <Link
              to="/contact"
              className="btn border border-navy/15 bg-white text-navy transition-colors duration-300 hover:border-gold hover:bg-gold"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>

      <CTA id="about-cta" title="Connect With KHIZAR FORGE AND FITTINGS" subtitle={null} />
    </PageLayout>
  )
}

// Page sections, in the order they appear above.

function WhoWeAre() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Company information */}
        <div>
          <SectionHeading align="left" eyebrow={whoWeAre.eyebrow} title={whoWeAre.title} />

          <Reveal delay={0.18}>
            <p className="mt-8 text-base leading-[1.8] text-steel/85 sm:text-lg">
              {whoWeAre.content}
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-9 flex items-center gap-3">
              <span className="h-8 w-1 bg-gold" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                Manufactured With Precision. Delivered With Trust.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Industrial image */}
        <Reveal delay={0.15}>
          <FramedImage
            src={whoWeAre.image}
            alt={whoWeAre.imageAlt}
            shadowClassName="shadow-[0_28px_60px_-24px_rgba(11,22,40,0.55)]"
          />
        </Reveal>
      </div>
    </section>
  )
}

function CompanyOverview() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Editorial image */}
        <Reveal className="lg:col-span-6">
          <FramedImage
            src={companyOverview.image}
            alt={companyOverview.imageAlt}
            cornerClassName="h-24 w-24"
          />
        </Reveal>

        {/* Text area */}
        <div className="lg:col-span-6">
          <SectionHeading
            align="left"
            eyebrow={companyOverview.eyebrow}
            title={companyOverview.title}
          />

          <Reveal delay={0.18}>
            <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
              <p className="text-base leading-[1.8] text-steel/85 sm:text-lg">
                {companyOverview.content}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="mt-8 font-display text-lg font-bold tracking-tight text-navy sm:text-xl">
              KHIZAR FORGE AND FITTINGS
            </p>
            <span className="mt-3 block h-0.5 w-10 bg-gold" aria-hidden="true" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const MISSION_ICONS = {
  mission: Target,
  vision: Eye,
}

function MissionVision() {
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
            const Icon = MISSION_ICONS[item.id] ?? Target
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

// Neutral geometric icons. Replace them when real capability names are added.
const CAPABILITY_ICONS = [Hexagon, Diamond, Circle, Square]

function CompanyCapabilities() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={capabilities.eyebrow} title={capabilities.title} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {capabilities.items.map((item, index) => {
            const Icon = CAPABILITY_ICONS[index % CAPABILITY_ICONS.length]

            return (
              <Reveal key={item.id} delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)] sm:p-7">
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold-muted/40 bg-gold/10 text-steel transition-colors duration-300 group-hover:border-gold group-hover:bg-navy group-hover:text-gold">
                      <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-[11px] font-semibold tracking-[0.22em] text-slate-500"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold leading-snug text-navy">
                    {item.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const VALUE_ICONS = [Triangle, Octagon, CircleDot, Plus]

function CoreValues() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={coreValues.eyebrow} title={coreValues.title} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {coreValues.items.map((item, index) => {
            const Icon = VALUE_ICONS[index % VALUE_ICONS.length]

            return (
              <Reveal key={item.id} delay={index * 0.08} className="h-full">
                <article className="group flex h-full flex-col rounded-sm border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.3)] sm:p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold/50 bg-gold/10 text-gold-muted transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                    <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold leading-snug text-navy">
                    {item.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  <span
                    className="mt-6 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-16"
                    aria-hidden="true"
                  />
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function CompanyInformation() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading align="left" eyebrow={additionalInfo.eyebrow} title={additionalInfo.title} />

        <Reveal delay={0.14}>
          <div className="relative mt-10 min-h-[210px] overflow-hidden rounded-sm bg-navy p-8 text-white sm:p-10 lg:mt-12 lg:p-14">
            <span className="absolute left-0 top-0 h-full w-1 bg-gold" aria-hidden="true" />
            <span
              className="absolute right-0 top-0 h-24 w-24 border-b border-l border-gold/40"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-white/5"
              aria-hidden="true"
            />

            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              <span className="h-px w-6 bg-gold-muted" aria-hidden="true" />
              KHIZAR FORGE AND FITTINGS
            </p>

            <div className="mt-5 max-w-4xl">
              <p className="whitespace-pre-line text-base leading-relaxed text-white/85 sm:text-lg">
                {additionalInfo.content}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}