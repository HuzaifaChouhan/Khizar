import { m } from 'framer-motion'
import { ArrowRight, BadgeCheck, ChevronRight, ClipboardCheck, FileText, Ruler, SearchCheck, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import FramedImage from '../components/FramedImage.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import SectionNote from '../components/SectionNote.jsx'
import { inspectionTesting, qualityCta, qualityDocumentation, qualityGallery, qualityHero, qualityPhilosophy, qualityProcess, qualityRequirements } from '../data/qualityData.js'

export default function Quality() {
  return (
    <PageLayout>
      <QualityHero />
      <QualityPhilosophy />
      <QualityProcess />
      <InspectionTesting />
      <QualityDocumentation />
      <QualityRequirements />
      <QualityGallery />
      <QualityCTA />
    </PageLayout>
  )
}

// Sections used only on this page.

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

function QualityHero() {
  return (
    <section className="relative flex min-h-[68svh] items-center overflow-hidden bg-navy pb-16 pt-28 text-white sm:min-h-[72svh] lg:pb-24 lg:pt-36">
      <m.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: 'easeOut' }}
      >
        <img
          src={qualityHero.image}
          alt={qualityHero.imageAlt}
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </m.div>

      <div className="absolute inset-0 bg-navy/70" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-linear-to-r from-navy via-navy/85 to-navy/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-navy/70"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-12 top-32 hidden h-44 w-44 border-r border-t border-gold/30 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-12 hidden h-24 w-24 border-b border-r border-gold/15 lg:block"
        aria-hidden="true"
      />

      <m.div
        className="container-x relative z-10"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <m.nav variants={item} aria-label="Breadcrumb">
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
              Quality
            </li>
          </ol>
        </m.nav>

        <m.p
          variants={item}
          className="mt-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-xs"
        >
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
          Manufactured With Precision. Delivered With Trust.
        </m.p>

        <m.h1
          variants={item}
          className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          {qualityHero.title}
        </m.h1>

        <m.span
          variants={item}
          className="mt-6 block h-1 w-16 bg-gold"
          aria-hidden="true"
        />

        <m.div variants={item} className="mt-7 max-w-2xl">
          <p className="text-base leading-relaxed text-white/85 sm:text-lg">
            {qualityHero.description}
          </p>
        </m.div>
      </m.div>
    </section>
  )
}

function QualityPhilosophy() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow={qualityPhilosophy.eyebrow}
              title={qualityPhilosophy.title}
            />

            <Reveal delay={0.16}>
              <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
                <p className="text-base leading-[1.8] text-steel/85 sm:text-lg">
                  {qualityPhilosophy.content}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <p className="mt-8 flex items-center gap-3">
                <span className="h-8 w-1 shrink-0 bg-gold" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel sm:text-xs">
                  {qualityPhilosophy.tagline}
                </span>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="lg:col-span-6">
            <FramedImage src={qualityPhilosophy.image} alt={qualityPhilosophy.imageAlt} />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {qualityPhilosophy.blocks.map((block, index) => (
            <Reveal key={block.id} delay={index * 0.07} className="h-full">
              <article className="group flex h-full flex-col rounded-sm border border-slate-200 bg-mist p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.3)] sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-lg font-bold leading-snug text-navy">
                    {block.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-[11px] font-semibold tracking-[0.22em] text-gold-muted"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <span
                  className="mt-3 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-14"
                  aria-hidden="true"
                />

                <p className="mt-4 flex-1 text-sm leading-[1.75] text-steel">
                  {block.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const PROCESS_ICONS = [ClipboardCheck, SearchCheck, Ruler, ShieldCheck, BadgeCheck]

function QualityProcess() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          theme="dark"
          eyebrow={qualityProcess.eyebrow}
          title={qualityProcess.title}
          subtitle={qualityProcess.subtitle}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5 xl:gap-5">
          {qualityProcess.items.map((item, index) => {
            const Icon = PROCESS_ICONS[index]

            return (
              <Reveal key={item.id} delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-navy p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-[0_24px_45px_-22px_rgba(0,0,0,0.65)] xl:p-6">
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className="font-display text-4xl font-extrabold leading-none text-gold"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-gold/10 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-navy">
                      <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold leading-snug text-white sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-[1.75] text-white/75">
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

        <SectionNote>{qualityProcess.note}</SectionNote>
      </div>
    </section>
  )
}

function InspectionTesting() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:order-2 lg:col-span-6">
          <SectionHeading
            align="left"
            eyebrow={inspectionTesting.eyebrow}
            title={inspectionTesting.title}
          />

          <Reveal delay={0.16}>
            <dl className="mt-8 divide-y divide-gold-muted/30 border-y border-gold-muted/40">
              {inspectionTesting.fields.map((field, index) => (
                <div key={field.id} className="py-4 sm:py-5">
                  <dt className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel sm:text-xs">
                    <span
                      aria-hidden="true"
                      className="text-gold-muted tabular-nums"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {field.title}
                  </dt>
                  <dd className="mt-2.5 pl-8 text-sm leading-[1.75] text-slate-600">
                    {field.description}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <SectionNote theme="light">{inspectionTesting.note}</SectionNote>
        </div>

        <Reveal delay={0.15} className="lg:order-1 lg:col-span-6">
          <FramedImage
            src={inspectionTesting.image}
            alt={inspectionTesting.imageAlt}
            cornerClassName="h-24 w-24"
          />
        </Reveal>
      </div>
    </section>
  )
}

const DOCUMENT_ICONS = {
  ibr: BadgeCheck,
  material: FileText,
  inspection: SearchCheck,
}

function QualityDocumentation() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/3 hidden h-80 w-80 border border-gold/15 lg:block"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              theme="dark"
              align="left"
              eyebrow={qualityDocumentation.eyebrow}
              title={qualityDocumentation.title}
            />
          </div>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="border-l-2 border-gold pl-5 sm:pl-6">
              <p className="text-base leading-[1.8] text-white/80 sm:text-lg">
                {qualityDocumentation.content}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {qualityDocumentation.items.map((item, index) => {
            const Icon = DOCUMENT_ICONS[item.icon]

            return (
              <Reveal key={item.id} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-sm bg-white p-5 text-navy transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_45px_-22px_rgba(0,0,0,0.55)] sm:p-6">
                  <div className="flex h-32 items-center justify-center rounded-sm border border-gold-muted/40 bg-mist">
                    <span
                      className="flex h-16 w-16 items-center justify-center rounded-sm border border-gold-muted/50 bg-gold/15 text-gold-muted"
                      aria-hidden="true"
                    >
                      <Icon size={30} strokeWidth={1.6} />
                    </span>
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-steel">
                      Documentation {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy sm:text-xl">
                    {item.title}
                  </h3>

                  <span className="mt-3 block h-0.5 w-8 bg-gold" aria-hidden="true" />

                  <p className="mt-4 flex-1 text-sm leading-[1.75] text-slate-600">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <SectionNote>{qualityDocumentation.note}</SectionNote>

        <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
          <Link to={qualityDocumentation.cta.to} className="btn btn-gold group w-full sm:w-auto">
            {qualityDocumentation.cta.label}
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
          <Link
            to={qualityDocumentation.secondaryCta.to}
            className="btn btn-outline-light w-full sm:w-auto"
          >
            {qualityDocumentation.secondaryCta.label}
          </Link>
        </div>
      </div>
    </section>
  )
}

const REQUIREMENT_ICONS = {
  specifications: Ruler,
  documentation: FileText,
  compliance: ShieldCheck,
  inspection: ClipboardCheck,
}

function QualityRequirements() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={qualityRequirements.eyebrow}
          title={qualityRequirements.title}
          subtitle={qualityRequirements.content}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {qualityRequirements.items.map((item, index) => {
            const Icon = REQUIREMENT_ICONS[item.icon]

            return (
              <Reveal key={item.id} delay={index * 0.07} className="h-full">
                <article className="group flex h-full flex-col rounded-sm border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.3)] sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold-muted/40 bg-gold/15 text-gold-muted transition-colors duration-500 group-hover:bg-gold group-hover:text-navy"
                      aria-hidden="true"
                    >
                      <Icon size={20} strokeWidth={1.75} />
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

                  <span
                    className="mt-3 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-14"
                    aria-hidden="true"
                  />

                  <p className="mt-4 flex-1 text-sm leading-[1.75] text-steel">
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

function QualityGallery() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={qualityGallery.eyebrow} title={qualityGallery.title} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4">
          {qualityGallery.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-slate-200 bg-navy">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-ink/5 transition-opacity duration-500 group-hover:opacity-90"
                  aria-hidden="true"
                />
                <span
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-4 text-[11px] font-semibold tracking-[0.22em] text-gold"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span
                    className="block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-14"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <SectionNote theme="light">{qualityGallery.note}</SectionNote>
      </div>
    </section>
  )
}

function QualityCTA() {
  return (
    <section id="quality-cta" className="relative overflow-hidden bg-ink py-24 text-white md:py-32">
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
          {qualityCta.eyebrow}
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
        </p>

        <h2 className="mt-4 max-w-4xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
          {qualityCta.title}
        </h2>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
          {qualityCta.description}
        </p>

        <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3.5 sm:w-auto sm:flex-row sm:items-center">
          {qualityCta.actions.map((action) => (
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