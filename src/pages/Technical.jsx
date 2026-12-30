import { m } from 'framer-motion'
import { ArrowRight, BadgeCheck, ClipboardCheck, ClipboardList, FileText, Layers, Ruler, Settings } from 'lucide-react'
import { Link } from 'react-router-dom'
import FramedImage from '../components/FramedImage.jsx'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import SectionNote from '../components/SectionNote.jsx'
import { technicalCategories, technicalCta, technicalDocumentation, technicalHero, technicalIntro } from '../data/technicalData.js'

export default function Technical() {
  return (
    <PageLayout>
      <TechnicalHero />
      <TechnicalIntro />
      <TechnicalCategories />
      <TechnicalDocumentation />
      <TechnicalCTA />
    </PageLayout>
  )
}

// Sections used only on this page.

function TechnicalHero() {
  return <PageHero {...technicalHero} currentPage="Technical" plainDescription />
}

function TechnicalIntro() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
              {technicalIntro.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              {technicalIntro.title}
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
              <p className="text-base leading-[1.8] text-steel/85 sm:text-lg">
                {technicalIntro.description}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-8 flex items-center gap-3">
              <span className="h-8 w-1 shrink-0 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel sm:text-xs">
                Manufactured With Precision. Delivered With Trust.
              </span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-6">
          <FramedImage src={technicalIntro.image} alt={technicalIntro.imageAlt} />
        </Reveal>
      </div>
    </section>
  )
}

function TechnicalCategories() {
  return (
    <section className="bg-mist py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Product Categories"
          title="Technical Information by Product Range"
          subtitle="Select a product category to view the related products and details."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
          {technicalCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.07} className="h-full">
              <TechnicalCategoryCard category={category} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const CATEGORY_ICONS = [FileText, Layers, Settings, ClipboardList]

function TechnicalCategoryCard({ category, index }) {
  const Icon = CATEGORY_ICONS[index % CATEGORY_ICONS.length]

  return (
    <article className="group relative flex h-full flex-col rounded-sm border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)] sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <span
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-gold/50 bg-gold/15 text-navy transition-colors duration-300 group-hover:bg-gold"
          aria-hidden="true"
        >
          <Icon size={21} />
        </span>
        <span aria-hidden="true" className="text-[11px] font-semibold tracking-[0.22em] text-gold-muted">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <span
        className="mt-5 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-14"
        aria-hidden="true"
      />

      <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy">
        {category.name}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
        {category.description}
      </p>

      <Link
        to={category.to}
        className="mt-5 inline-flex items-center justify-center gap-2 rounded-md border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition-colors duration-300 after:absolute after:inset-0 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
      >
        View Products
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </article>
  )
}

const DOCUMENT_ICONS = [Ruler, FileText, BadgeCheck, ClipboardCheck]

function TechnicalDocumentation() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24 lg:py-28">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          theme="dark"
          eyebrow={technicalDocumentation.eyebrow}
          title={technicalDocumentation.title}
          subtitle={technicalDocumentation.description}
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {technicalDocumentation.items.map((item, index) => {
            const Icon = DOCUMENT_ICONS[index % DOCUMENT_ICONS.length]

            return (
              <Reveal key={item.id} delay={index * 0.07} className="h-full">
                <article className="flex h-full flex-col rounded-sm border border-white/10 bg-white/5 p-5 transition-colors duration-300 hover:border-gold/40 sm:p-6">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-gold/50 bg-gold/15 text-gold"
                    aria-hidden="true"
                  >
                    <Icon size={21} strokeWidth={1.75} />
                  </span>

                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">
                    {item.title}
                  </h3>

                  <span className="mt-3 block h-0.5 w-8 bg-gold" aria-hidden="true" />

                  <p className="mt-4 flex-1 text-sm leading-[1.75] text-white/75">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <SectionNote>
          Documentation is provided as applicable to the product category, order specifications,
          and compliance requirements.
        </SectionNote>

        <div className="mt-8">
          <Link to={technicalDocumentation.link.to} className="btn btn-gold group">
            {technicalDocumentation.link.label}
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

function TechnicalCTA() {
  return (
    <section
      id="technical-cta"
      className="relative overflow-hidden bg-ink py-24 text-white md:py-32"
    >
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

      <m.div
        className="container-x relative z-10 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -80px 0px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:text-xs">
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
          {technicalCta.eyebrow}
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
        </p>

        <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
          {technicalCta.title}
        </h2>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
          {technicalCta.description}
        </p>

        <m.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="mt-9">
          <Link to={technicalCta.buttonTo} className="btn btn-gold group">
            {technicalCta.buttonLabel}
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </m.div>
      </m.div>
    </section>
  )
}