import { ArrowDown, ArrowRight, Check, ChevronDown, ChevronRight, ClipboardCheck, Droplets, Factory, FileCheck, Flame, Gauge, Layers, Package, ShieldCheck, Thermometer, Wrench, Zap } from 'lucide-react'
import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import SectionNote from '../components/SectionNote.jsx'
import { additionalIndustryInfo, applications, industriesCta, industriesHero, industriesIntro, industrySectors, industryShowcase, industrySolutions } from '../data/industriesData.js'

export default function Industries() {
  return (
    <PageLayout>
      <IndustriesHero />
      <IndustriesIntro />
      <IndustriesGrid />
      <IndustrySectors />
      <Applications />
      <IndustrySolutions />
      <AdditionalIndustryInfo />
      <IndustriesCTA />
    </PageLayout>
  )
}

// Sections used only on this page.

function IndustriesHero() {
  return (
    <section className="relative flex min-h-[62svh] items-center overflow-hidden bg-ink pb-16 pt-32 text-white sm:min-h-[66svh] sm:pb-20 sm:pt-36 lg:min-h-[70svh] lg:pb-28 lg:pt-40">
      <div className="absolute inset-0">
        <img
          src={industriesHero.image}
          alt={industriesHero.imageAlt}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-ink/65" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-linear-to-r from-ink/95 via-ink/65 to-ink/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-ink/70"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <nav aria-label="Breadcrumb">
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
              Industries
            </li>
          </ol>
        </nav>

        <p className="mt-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-xs">
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
          {industriesHero.eyebrow}
        </p>

        <h1 className="mt-4 max-w-5xl font-display text-[2.3rem] font-extrabold leading-[1.07] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.1rem]">
          {industriesHero.title}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl">
          {industriesHero.description}
        </p>

        <div className="mt-9">
          <a href={`#${industriesHero.ctaTarget}`} className="btn btn-gold group">
            {industriesHero.ctaLabel}
            <ArrowDown
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  )
}

function IndustriesIntro() {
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

function IndustriesGrid() {
  return (
    <section id="industries-we-support" className="scroll-mt-24 bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={industryShowcase.eyebrow}
          title={industryShowcase.title}
          subtitle={industryShowcase.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6 xl:grid-cols-4">
          {industryShowcase.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05} className="h-full">
              <IndustryCard item={item} index={index} />
            </Reveal>
          ))}
        </div>

        <SectionNote theme="light">{industryShowcase.note}</SectionNote>
      </div>
    </section>
  )
}

function IndustryCard({ item, index }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)]">
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
        decoding="async"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-ink/60 via-ink/5 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-sm bg-ink/75 px-2.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-gold backdrop-blur-sm">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold leading-snug text-navy">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-steel/80">{item.description}</p>

        <ul
          aria-label={`Application areas for ${item.title}`}
          className="mt-4 flex flex-wrap gap-2"
        >
          {item.applications.map((application) => (
            <li
              key={application.title}
              className="rounded-full border border-slate-200 bg-mist/70 px-2.5 py-1 text-[11px] font-medium text-steel"
            >
              {application.title}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => setOpen((isOpen) => !isOpen)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={`${open ? 'Hide' : 'View'} applications for ${item.title}`}
            className="flex w-full items-center justify-between gap-3 border-t border-slate-200 pb-2 pt-4 text-left text-sm font-semibold text-navy transition-colors duration-300 hover:text-gold-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
          >
            {open ? 'Hide Applications' : 'View Applications'}
            <ChevronDown
              size={17}
              aria-hidden="true"
              className={`shrink-0 text-gold-muted transition-transform duration-300 ${
                open ? 'rotate-180' : ''
              }`}
            />
          </button>

          <div
            id={panelId}
            aria-hidden={!open}
            inert={!open}
            className={`grid transition-[grid-template-rows] duration-300 ease-out ${
              open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
            }`}
          >
            <div className="overflow-hidden">
              <ul
                className={`mt-4 space-y-3 border-t border-slate-200 pt-4 transition-opacity duration-300 ${
                  open ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {item.applications.map((application) => (
                  <li key={application.title} className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold/25 text-navy"
                      aria-hidden="true"
                    >
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold leading-snug text-navy">
                        {application.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-steel/75">
                        {application.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

const SECTOR_ICONS = {
  zap: Zap,
  flame: Flame,
  factory: Factory,
  droplets: Droplets,
}

function IndustrySectors() {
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
            const Icon = SECTOR_ICONS[group.icon] ?? Zap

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

const chipClass =
  'inline-flex items-center rounded-md border border-slate-200 bg-mist px-2.5 py-1.5 text-xs font-medium text-navy transition-colors duration-300'

function Applications() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={applications.eyebrow}
          title={applications.title}
          subtitle={applications.subtitle}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 xl:grid-cols-4">
          {applications.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05} className="h-full">
              <article className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_22px_40px_-24px_rgba(11,22,40,0.35)]">
                <div className="flex items-center gap-3">
                  <span className="font-display text-2xl font-extrabold leading-none text-gold-muted/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                </div>

                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel/80">{item.description}</p>

                <div className="mt-auto pt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-steel">
                    Relevant Product Categories
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {item.products.map((product) => (
                      <li key={product.label}>
                        {product.to ? (
                          <Link
                            to={product.to}
                            className={`${chipClass} hover:border-gold hover:bg-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted`}
                          >
                            {product.label}
                          </Link>
                        ) : (
                          <span className={chipClass}>{product.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <SectionNote theme="light">{applications.note}</SectionNote>
      </div>
    </section>
  )
}

const SOLUTION_ICONS = {
  flame: Flame,
  layers: Layers,
  wrench: Wrench,
  gauge: Gauge,
  package: Package,
}

const SPANS = ['lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2']

function IndustrySolutions() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={industrySolutions.eyebrow}
          title={industrySolutions.title}
          subtitle={industrySolutions.subtitle}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6">
          {industrySolutions.items.map((item, index) => {
            const Icon = SOLUTION_ICONS[item.icon] ?? Layers

            return (
              <Reveal
                key={item.id}
                delay={index * 0.06}
                className={`${SPANS[index % SPANS.length]} h-full`}
              >
                <article className="group flex h-full flex-col rounded-sm border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)] sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-gold/40 bg-gold/15 text-navy">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.24em] text-steel/45">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-steel/80">{item.description}</p>

                  <div className="mt-auto pt-5">
                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-steel">
                        Relevant Product Categories
                      </p>
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {item.products.map((product) => (
                          <li key={product.label}>
                            <Link
                              to={product.to}
                              className="inline-flex items-center rounded-md border border-slate-200 bg-mist px-2.5 py-1.5 text-xs font-medium text-navy transition-colors duration-300 hover:border-gold hover:bg-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
                            >
                              {product.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex justify-center lg:mt-12">
            <Link to="/products" className="btn btn-dark group">
              Explore Our Products
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="text-gold transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <SectionNote theme="light">{industrySolutions.note}</SectionNote>
      </div>
    </section>
  )
}

const INFO_ICONS = {
  layers: Layers,
  thermometer: Thermometer,
  clipboard: ClipboardCheck,
  filecheck: FileCheck,
  shield: ShieldCheck,
}

function AdditionalIndustryInfo() {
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
            const Icon = INFO_ICONS[item.icon] ?? Layers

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

function IndustriesCTA() {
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