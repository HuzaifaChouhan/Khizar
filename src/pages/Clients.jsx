import { ArrowRight, BadgeCheck, Building2, ClipboardCheck, Factory, FileCheck, Flame, HardHat, Layers, PackageCheck, Quote, ScrollText, Truck, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTA from '../components/CTA.jsx'
import EmptyState from '../components/EmptyState.jsx'
import FramedImage from '../components/FramedImage.jsx'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { clientDifferentiators, clientSegments, clients, clientsCta, clientsHero, clientsIntro, clientsLogos, manufacturingDivision, qualityCompliance, tradingDivision } from '../data/clientsData.js'

export default function Clients() {
  return (
    <PageLayout>
      <ClientsHero />
      <ClientLogoShowcase />
      <ClientsIntro />
      <ClientSegments />
      <ManufacturingDivision />
      <TradingDivision />
      <QualityCompliance />
      <ClientDifferentiators />
      <ClientsCTA />
    </PageLayout>
  )
}

// Sections used only on this page.

function ClientsHero() {
  return <PageHero {...clientsHero} currentPage="Clients" plainDescription />
}

function ClientsIntro() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow={clientsIntro.eyebrow}
              title={clientsIntro.title}
            />

            <div className="mt-8 space-y-5 border-l-2 border-gold pl-5 sm:pl-6">
              {clientsIntro.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.12 + index * 0.08}>
                  <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.2} className="lg:col-span-6">
            <FramedImage
              src={clientsIntro.image}
              alt={clientsIntro.imageAlt}
              note="Industrial image shown for illustration."
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ClientSegments() {
  return (
    <section className="border-y border-slate-200 bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={clientSegments.eyebrow}
          title={clientSegments.title}
          subtitle={clientSegments.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {clientSegments.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <ClientSegmentCard item={item} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const SEGMENT_ICONS = {
  boiler: Flame,
  epc: HardHat,
  industrial: Factory,
}

function ClientSegmentCard({ item, index }) {
  const Icon = SEGMENT_ICONS[item.icon] ?? Factory

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)] sm:p-6">
      <span
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold-muted/70 bg-mist text-navy transition-colors duration-500 group-hover:border-gold group-hover:bg-gold"
        >
          <Icon size={21} strokeWidth={1.75} />
        </span>
        <span
          aria-hidden="true"
          className="text-[11px] font-semibold tracking-[0.22em] text-gold-muted"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy">
        {item.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
        {item.description}
      </p>

      <span
        className="mt-6 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-16"
        aria-hidden="true"
      />
    </article>
  )
}

function ManufacturingDivision() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={manufacturingDivision.eyebrow}
          title={manufacturingDivision.title}
          subtitle={manufacturingDivision.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {manufacturingDivision.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.07} className="h-full">
              <ManufacturingCategoryCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ManufacturingCategoryCard({ item }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.4)]">
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold leading-snug text-navy">
          {item.name}
        </h3>

        <ul className="mt-4 flex flex-1 flex-col gap-2">
          {item.productTypes.map((type) => (
            <li key={type} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
              <span
                className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-gold"
                aria-hidden="true"
              />
              {type}
            </li>
          ))}
        </ul>

        <Link
          to={item.productTo}
          aria-label={`Explore ${item.name} products`}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-md border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition-colors duration-300 after:absolute after:inset-0 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
        >
          Explore Products
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  )
}

function TradingDivision() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          theme="dark"
          eyebrow={tradingDivision.eyebrow}
          title={tradingDivision.title}
          subtitle={tradingDivision.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {tradingDivision.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.07} className="h-full">
              <TradingCategoryCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function TradingCategoryCard({ item }) {
  const hasTypes = item.productTypes?.length > 0

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-navy transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_24px_45px_-22px_rgba(0,0,0,0.65)]">
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
        <span
          className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-navy to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
          Trading Division
        </p>
        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white">
          {item.name}
        </h3>

        {hasTypes ? (
          <ul className="mt-4 flex flex-1 flex-col gap-2">
            {item.productTypes.map((type) => (
              <li key={type} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/70">
                <span
                  className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-gold"
                  aria-hidden="true"
                />
                {type}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 flex-1 text-sm leading-relaxed text-white/70">
            {item.description}
          </p>
        )}

        <Link
          to={item.productTo}
          aria-label={`Explore ${item.name} products`}
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-md border border-gold/40 bg-gold/10 px-4 py-2.5 text-sm font-semibold text-gold transition-colors duration-300 after:absolute after:inset-0 hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          Explore Products
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  )
}

function QualityCompliance() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow={qualityCompliance.eyebrow}
              title={qualityCompliance.title}
            />

            <Reveal delay={0.16}>
              <p className="mt-8 border-l-2 border-gold pl-5 text-base leading-relaxed text-slate-600 sm:pl-6 sm:text-lg">
                {qualityCompliance.content}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="lg:col-span-6">
            <FramedImage
              src={qualityCompliance.image}
              alt={qualityCompliance.imageAlt}
              note="Industrial image shown for illustration."
            />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:gap-5">
          {qualityCompliance.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.07} className="h-full">
              <QualityComplianceCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const COMPLIANCE_ICONS = {
  badge: BadgeCheck,
  certificate: FileCheck,
  material: ScrollText,
  inspection: ClipboardCheck,
  dispatch: PackageCheck,
}

function QualityComplianceCard({ item }) {
  const Icon = COMPLIANCE_ICONS[item.icon] ?? BadgeCheck

  return (
    <article className="group relative flex h-full flex-col rounded-sm border border-slate-200 bg-mist p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.3)] sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold-muted/70 bg-white text-navy transition-colors duration-500 group-hover:border-gold group-hover:bg-gold"
        >
          <Icon size={21} strokeWidth={1.75} />
        </span>
      </div>

      <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy">
        {item.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
        {item.description}
      </p>

      <span
        className="mt-6 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-16"
        aria-hidden="true"
      />
    </article>
  )
}

const DIFFERENTIATOR_ICONS = {
  badge: BadgeCheck,
  factory: Factory,
  layers: Layers,
  file: FileCheck,
  truck: Truck,
  users: Users,
}

function ClientDifferentiators() {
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
            const Icon = DIFFERENTIATOR_ICONS[item.icon] ?? BadgeCheck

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

function ClientLogoShowcase() {
  return (
    <section className="border-y border-slate-200 bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={clientsLogos.eyebrow}
          title={clientsLogos.title}
        />

        <Reveal delay={0.12}>
          {clients.length > 0 ? (
            <div className="mt-12 lg:mt-16">
              <ClientGrid clients={clients} />
            </div>
          ) : (
            <div className="mx-auto mt-12 max-w-3xl lg:mt-16">
              <EmptyState
                icon={Building2}
                title={clientsLogos.emptyState.title}
                description={clientsLogos.emptyState.description}
              />
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}

/**
 * Compact logo grid: 3 columns on mobile, 4 on tablet, 6 to 8 on desktop.
 */
function ClientGrid({ clients = [] }) {
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6 xl:grid-cols-8">
      {clients.map((client, index) => (
        <Reveal key={client.id} delay={(index % 8) * 0.04} className="h-full">
          <ClientLogoCard client={client} />
        </Reveal>
      ))}
    </div>
  )
}

/**
 * Client logo card. Shows the logo at its natural aspect ratio without
 * stretching, with the client name below when one is provided.
 */
function ClientLogoCard({ client }) {
  return (
    <article className="group relative flex h-full flex-col items-center overflow-hidden rounded-sm border border-slate-200 bg-white p-2 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_20px_40px_-22px_rgba(11,22,40,0.35)] sm:p-3">
      <span
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="flex min-h-[68px] w-full flex-1 items-center justify-center">
        <img
          src={client.logo}
          alt={client.logoAlt || (client.name ? `${client.name} logo` : 'Client logo')}
          loading="lazy"
          className="max-h-16 w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      {client.name && (
        <h3 className="mt-2 font-display text-[11px] font-semibold leading-snug text-navy sm:text-xs">
          {client.name}
        </h3>
      )}
      {client.category && (
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-steel">
          {client.category}
        </p>
      )}
    </article>
  )
}

function ClientsCTA() {
  return (
    <CTA id="clients-cta" title={clientsCta.title} subtitle={clientsCta.description} />
  )
}