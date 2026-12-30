import { ArrowRight, Briefcase, Clock, Cog, Factory, Layers, MapPin, ShieldCheck } from 'lucide-react'
import { useCallback, useState } from 'react'
import CTA from '../components/CTA.jsx'
import EmptyState from '../components/EmptyState.jsx'
import FramedImage from '../components/FramedImage.jsx'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import JobDetailsModal from '../components/careers/JobDetailsModal.jsx'
import { careerBenefits, careerOpenings, careersCta, careersHero, careersIntro, jobOpenings } from '../data/careersData.js'

export default function Careers() {
  const [activeJob, setActiveJob] = useState(null)
  const closeJob = useCallback(() => setActiveJob(null), [])

  return (
    <PageLayout>
      <CareersHero />
      <CareersIntro />
      <CareerBenefits />
      <CareerOpenings onView={setActiveJob} />
      <JobDetailsModal job={activeJob} onClose={closeJob} />
      <CareersCTA />
    </PageLayout>
  )
}

// Sections used only on this page.

function CareersHero() {
  return <PageHero {...careersHero} currentPage="Careers" plainDescription />
}

function CareersIntro() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow={careersIntro.eyebrow}
              title={careersIntro.title}
            />

            <div className="mt-8 space-y-5 border-l-2 border-gold pl-5 sm:pl-6">
              {careersIntro.paragraphs.map((paragraph, index) => (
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
              src={careersIntro.image}
              alt={careersIntro.imageAlt}
              note="Industrial image shown for illustration."
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CareerBenefits() {
  return (
    <section className="border-y border-slate-200 bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={careerBenefits.eyebrow}
          title={careerBenefits.title}
          subtitle={careerBenefits.subtitle}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {careerBenefits.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="h-full">
              <CareerBenefitCard item={item} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const BENEFIT_ICONS = {
  manufacturing: Factory,
  compliance: ShieldCheck,
  engineering: Cog,
  solutions: Layers,
}

function CareerBenefitCard({ item, index }) {
  const Icon = BENEFIT_ICONS[item.icon] ?? Factory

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

function CareerOpenings({ onView }) {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={careerOpenings.eyebrow}
          title={careerOpenings.title}
          subtitle={careerOpenings.subtitle}
        />

        {jobOpenings.length > 0 ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {jobOpenings.map((job, index) => (
              <Reveal key={job.id} delay={index * 0.07} className="h-full">
                <JobCard job={job} onView={onView} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.12}>
            <div className="mx-auto mt-12 max-w-3xl lg:mt-16">
              <EmptyState
                icon={Briefcase}
                title={careerOpenings.emptyState.title}
                description={careerOpenings.emptyState.description}
              />
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

function MetaItem({ icon: Icon, children }) {
  if (!children) return null

  return (
    <li className="inline-flex items-center gap-1.5 text-xs text-steel">
      <Icon size={14} className="shrink-0 text-gold-muted" aria-hidden="true" />
      {children}
    </li>
  )
}

/**
 * Job listing card. The Apply Now button appears only when the job has an
 * approved application destination (applyUrl). View Details opens the modal.
 */
function JobCard({ job, onView }) {
  const details = [job.department, job.location, job.experience].filter(Boolean)

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)] sm:p-6">
      <span
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="font-display text-lg font-bold leading-snug text-navy sm:text-xl">
          {job.title}
        </h3>
        {job.employmentType && (
          <span className="inline-flex shrink-0 rounded-sm border border-gold-muted/70 bg-gold/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-steel">
            {job.employmentType}
          </span>
        )}
      </div>

      {details.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          <MetaItem icon={Briefcase}>{job.department}</MetaItem>
          <MetaItem icon={MapPin}>{job.location}</MetaItem>
          <MetaItem icon={Clock}>{job.experience}</MetaItem>
        </ul>
      )}

      {job.description && (
        <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
          {job.description}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2.5">
        {onView && (
          <button
            type="button"
            onClick={() => onView(job)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition-colors duration-300 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
          >
            View Details
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        )}

        {job.applyUrl && (
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-navy-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Apply Now
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}

function CareersCTA() {
  return (
    <CTA
      id="careers-cta"
      title={careersCta.title}
      subtitle={careersCta.description}
      quoteTo="/contact"
      ctaLabel="Contact Us"
    />
  )
}