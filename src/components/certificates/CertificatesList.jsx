import { Award } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import CertificateCard from './CertificateCard.jsx'
import { certificatesData, certificatesList } from '../../data/certificatesData.js'

export default function CertificatesList({ onView }) {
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
