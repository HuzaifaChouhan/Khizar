import { Award, Building2, Calendar, ChevronDown, Download, Eye, Hash, ShieldCheck } from 'lucide-react'
import { useId, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import SectionNote from '../components/SectionNote.jsx'
import CertificateViewer from '../components/certificates/CertificateViewer.jsx'
import { certificatesData, certificatesHero, certificatesList } from '../data/certificatesData.js'

export default function Certificates() {
  const [activeCertificate, setActiveCertificate] = useState(null)

  return (
    <PageLayout>
      <CertificatesHero />
      <CertificatesList onView={setActiveCertificate} />
      <CertificateViewer
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </PageLayout>
  )
}

// Sections used only on this page.

function CertificatesHero() {
  return <PageHero {...certificatesHero} currentPage="Certificates" plainDescription />
}

function CertificatesList({ onView }) {
  const hasCertificates = certificatesData.length > 0

  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={certificatesList.eyebrow}
          title={certificatesList.title}
          subtitle={certificatesList.subtitle}
        />

        {hasCertificates ? (
          <>
            <div className="mx-auto mt-12 grid max-w-5xl items-start gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
              {certificatesData.map((certificate, index) => (
                <Reveal key={certificate.id} delay={index * 0.07}>
                  <CertificateCard certificate={certificate} onView={onView} />
                </Reveal>
              ))}
            </div>

            <SectionNote theme="light">{certificatesList.note}</SectionNote>
          </>
        ) : (
          <Reveal delay={0.1}>
            <div className="mx-auto mt-12 max-w-3xl rounded-sm border border-dashed border-gold-muted/70 bg-white px-6 py-12 text-center sm:px-10 sm:py-16 lg:mt-16">
              <span
                className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-sm border border-gold/50 bg-gold/15 text-navy"
                aria-hidden="true"
              >
                <Award size={28} />
              </span>
              <h3 className="mt-6 font-display text-xl font-extrabold leading-snug text-navy sm:text-2xl">
                {certificatesList.emptyTitle}
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-steel/80 sm:text-base">
                {certificatesList.emptyMessage}
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}

const getFields = (certificate) =>
  [
    { label: 'Issuing Organization', value: certificate.organization, icon: Building2 },
    { label: 'Certificate Number', value: certificate.number, icon: Hash },
    { label: 'Standard', value: certificate.standard, icon: ShieldCheck },
    {
      label: certificate.dateLabel || 'Issue Date',
      value: certificate.issueDate,
      icon: Calendar,
    },
    { label: 'Expiry Date', value: certificate.expiryDate, icon: Calendar },
  ].filter((field) => field.value)

function CertificateCard({ certificate, onView }) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const detailsId = useId()
  const fields = getFields(certificate)
  const canPreview = Boolean(certificate.previewAvailable && certificate.image)
  const canDownload = Boolean(certificate.downloadAvailable && certificate.file)
  const hasAdditionalDetails = Boolean(certificate.additionalDetails?.length)

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.4)]">
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative flex h-[300px] items-center justify-center overflow-hidden border-b border-slate-200 bg-mist p-4 sm:h-[370px] lg:h-[410px]">
        {certificate.image ? (
          <img
            src={certificate.image}
            alt={certificate.imageAlt}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-gold-muted/70 bg-white/60 px-5 text-center">
            <Award size={34} className="text-gold-muted" aria-hidden="true" />
            <span className="text-xs italic text-steel">[Certificate Image]</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-steel/70">
              Preview Pending
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {hasAdditionalDetails && (
          <div>
            <button
              type="button"
              onClick={() => setDetailsOpen((isOpen) => !isOpen)}
              aria-expanded={detailsOpen}
              aria-controls={detailsId}
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-navy transition-colors duration-300 hover:text-gold-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
            >
              View Details
              <ChevronDown
                size={16}
                aria-hidden="true"
                className={`text-gold-muted transition-transform duration-300 ${
                  detailsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              id={detailsId}
              aria-hidden={!detailsOpen}
              inert={!detailsOpen}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                detailsOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                <dl
                  className={`mt-3 grid gap-x-5 gap-y-3 border-t border-slate-200 pt-4 transition-opacity duration-300 sm:grid-cols-2 ${
                    detailsOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  {certificate.additionalDetails.map((detail) => (
                    <div key={detail.label}>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                        {detail.label}
                      </dt>
                      <dd className="mt-0.5 break-words text-sm leading-relaxed text-navy">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        )}

        <p className="mt-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
          <span className="h-px w-4 bg-gold-muted" aria-hidden="true" />
          {certificate.category}
        </p>

        <h3 className="mt-3 font-display text-xl font-bold leading-snug text-navy">
          {certificate.title}
        </h3>

        {fields.length > 0 && (
          <dl className="mt-4 space-y-3 border-t border-slate-200 pt-4">
            {fields.map((field) => (
              <div key={field.label} className="flex items-start gap-2.5">
                <field.icon
                  size={15}
                  className="mt-1 shrink-0 text-gold-muted"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                    {field.label}
                  </dt>
                  <dd className="mt-0.5 break-words text-sm leading-relaxed text-navy">
                    {field.value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        )}

        {certificate.scope && (
          <div className="mt-4 border-t border-slate-200 pt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
              Official Scope
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-navy">{certificate.scope}</p>
          </div>
        )}

        {(certificate.initialRegistrationDate || certificate.firstSurveillanceDue) && (
          <dl className="mt-4 grid gap-2 border-t border-slate-200 pt-4 text-sm sm:grid-cols-2">
            {certificate.initialRegistrationDate && (
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                  Initial Registration
                </dt>
                <dd className="mt-0.5 text-navy">{certificate.initialRegistrationDate}</dd>
              </div>
            )}
            {certificate.firstSurveillanceDue && (
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                  First Surveillance Due
                </dt>
                <dd className="mt-0.5 text-navy">{certificate.firstSurveillanceDue}</dd>
              </div>
            )}
            {certificate.secondSurveillanceDue && (
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-steel">
                  Second Surveillance Due
                </dt>
                <dd className="mt-0.5 text-navy">{certificate.secondSurveillanceDue}</dd>
              </div>
            )}
          </dl>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-col gap-2.5 border-t border-slate-200 pt-5 sm:flex-row">
            {canPreview ? (
              <button
                type="button"
                onClick={() => onView(certificate)}
                aria-label={`View certificate: ${certificate.title}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition-colors duration-300 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
              >
                <Eye size={16} aria-hidden="true" />
                View Certificate
              </button>
            ) : (
              <button
                type="button"
                disabled
                title="Certificate file is not attached yet"
                className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-md border border-dashed border-gold-muted/70 bg-gold/10 px-4 py-2.5 text-sm font-semibold text-steel/70"
              >
                <Eye size={16} aria-hidden="true" />
                View Certificate
              </button>
            )}

            {canDownload && (
              <a
                href={certificate.file}
                download
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Download certificate: ${certificate.title}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-navy-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Download size={16} aria-hidden="true" className="text-gold" />
                Download Certificate
              </a>
            )}
          </div>

          {!canDownload && certificate.downloadNote && (
            <p className="mt-3 text-xs leading-relaxed text-slate-500">{certificate.downloadNote}</p>
          )}
        </div>
      </div>
    </article>
  )
}