import { m } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import FramedImage from '../components/FramedImage.jsx'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import PlaceholderText from '../components/PlaceholderText.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import SectionNote from '../components/SectionNote.jsx'
import { specialCta, specialDetails, specialHero, specialInformation, specialIntro, specialShowcase } from '../data/specialData.js'

export default function Special() {
  return (
    <PageLayout>
      <SpecialHero />
      <SpecialIntro />
      <SpecialShowcase />
      <SpecialInformation />
      <SpecialDetails />
      <SpecialCTA />
    </PageLayout>
  )
}

// Sections used only on this page.

function SpecialHero() {
  return <PageHero {...specialHero} currentPage="Special" />
}

function SpecialIntro() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
              {specialIntro.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-4">
              <PlaceholderText size="heading" className="px-3 py-2">
                {specialIntro.title}
              </PlaceholderText>
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
              <PlaceholderText size="lg">{specialIntro.content}</PlaceholderText>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-8 flex items-center gap-3">
              <span className="h-8 w-1 bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                KHIZAR FORGE AND FITTINGS
              </span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-6">
          <FramedImage src={specialIntro.image} alt={specialIntro.imageAlt} />
        </Reveal>
      </div>
    </section>
  )
}

function SpecialShowcase() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={specialShowcase.eyebrow} title={specialShowcase.title} />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {specialShowcase.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <SpecialCard item={item} />
            </Reveal>
          ))}
        </div>

        <SectionNote theme="light">
          These cards are editable placeholders. They do not list confirmed products or services.
        </SectionNote>
      </div>
    </section>
  )
}

function SpecialCard({ item }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.4)]">
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[4/3] overflow-hidden bg-mist">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {item.category && (
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
            <span className="h-px w-4 bg-gold-muted" aria-hidden="true" />
            {item.category}
          </p>
        )}

        <h3 className="mt-3">
          <PlaceholderText size="title" className="px-2.5 py-1">
            {item.name}
          </PlaceholderText>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
          <PlaceholderText size="body">{item.description}</PlaceholderText>
        </p>

        {item.cta && (
          <Link
            to={item.cta.to}
            aria-label={`${item.cta.label} for ${item.name}`}
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-md border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition-colors duration-300 after:absolute after:inset-0 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
          >
            {item.cta.label}
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        )}
      </div>
    </article>
  )
}

function SpecialInformation() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/3 hidden h-80 w-80 border border-gold/15 lg:block"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal delay={0.1} className="lg:col-span-6">
            <FramedImage
              src={specialInformation.image}
              alt={specialInformation.imageAlt}
              note=""
              shadowClassName="shadow-[0_28px_60px_-24px_rgba(0,0,0,0.65)]"
            />
          </Reveal>

          <div className="lg:col-span-6">
            <SectionHeading
              theme="dark"
              align="left"
              eyebrow={specialInformation.eyebrow}
              title={specialInformation.title}
            />

            <Reveal delay={0.16}>
              <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
                <PlaceholderText theme="dark" size="lg">
                  {specialInformation.description}
                </PlaceholderText>
              </div>
            </Reveal>

            <ul className="mt-8 space-y-4">
              {specialInformation.points.map((point, index) => (
                <Reveal key={point} delay={0.2 + index * 0.06}>
                  <li className="flex items-start gap-3">
                    <span
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-gold/40 bg-gold/10 text-gold"
                      aria-hidden="true"
                    >
                      <Check size={14} />
                    </span>
                    <PlaceholderText theme="dark" size="body" className="px-2.5 py-1">
                      {point}
                    </PlaceholderText>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <SectionNote>
          Information shown here is an editable placeholder. Images are representative industrial
          visuals and do not show confirmed company facilities, products or capabilities.
        </SectionNote>
      </div>
    </section>
  )
}

const getDetailFields = (item) =>
  [
    { label: 'Additional Information', value: item.additionalInformation },
    { label: 'Related Information', value: item.relatedInformation },
  ].filter((field) => field.value)

function SpecialDetails() {
  const items = specialDetails.items.filter(
    (item) => item.category || item.name || item.description || getDetailFields(item).length > 0,
  )

  if (!items.length) return null

  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={specialDetails.eyebrow} title={specialDetails.title} />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16">
          {items.map((item, index) => {
            const fields = getDetailFields(item)

            return (
              <Reveal key={item.id} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-steel">
                      Detail {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                  </div>

                  {item.category && (
                    <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                      Special Category
                    </p>
                  )}
                  {item.category && (
                    <p className="mt-2">
                      <PlaceholderText size="body" className="px-2.5 py-1">
                        {item.category}
                      </PlaceholderText>
                    </p>
                  )}

                  {item.name && (
                    <h3 className="mt-5">
                      <PlaceholderText size="title" className="px-2.5 py-1">
                        {item.name}
                      </PlaceholderText>
                    </h3>
                  )}

                  {item.description && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      <PlaceholderText size="body">{item.description}</PlaceholderText>
                    </p>
                  )}

                  {fields.length > 0 && (
                    <dl className="mt-6 space-y-5 border-t border-slate-200 pt-6">
                      {fields.map((field) => (
                        <div key={field.label}>
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                            {field.label}
                          </dt>
                          <dd className="mt-2">
                            <PlaceholderText size="body" className="px-2.5 py-1">
                              {field.value}
                            </PlaceholderText>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>

        <SectionNote theme="light">
          Detail entries are editable placeholders. Empty fields are hidden until content is added.
        </SectionNote>
      </div>
    </section>
  )
}

function SpecialCTA() {
  return (
    <section
      id="special-cta"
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
          {specialCta.eyebrow}
          <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
        </p>

        <h2 className="mt-4 max-w-3xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
          {specialCta.title}
        </h2>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
          {specialCta.description}
        </p>

        <m.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="mt-9">
          <Link to={specialCta.buttonTo} className="btn btn-gold group">
            {specialCta.buttonLabel}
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