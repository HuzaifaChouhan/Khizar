import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import CTA from '../components/CTA.jsx'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ContactEnquiryForm from '../components/contact/ContactEnquiryForm.jsx'
import { contactCta, contactHero, contactInfo, contactLocation } from '../data/contactData.js'

export default function Contact() {
  return (
    <PageLayout>
      <ContactHero />
      <ContactInformation />
      <ContactEnquiryForm />
      <ContactLocation />
      <ContactCTA />
    </PageLayout>
  )
}

// Sections used only on this page.

function ContactHero() {
  return <PageHero {...contactHero} currentPage="Contact Us" plainDescription />
}

const CONTACT_ICONS = {
  address: MapPin,
  phone: Phone,
  email: Mail,
}

function ContactInformation() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading eyebrow={contactInfo.eyebrow} title={contactInfo.title} />

        <Reveal delay={0.14}>
          <div className="mx-auto mt-6 flex max-w-2xl justify-center text-center">
            <p className="text-base leading-relaxed text-steel/85 sm:text-lg">
              {contactInfo.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-3 lg:mt-16">
          {contactInfo.cards.map((card, index) => {
            const Icon = CONTACT_ICONS[card.id] ?? MapPin

            return (
              <Reveal key={card.id} delay={index * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.3)] sm:p-7">
                  <span
                    className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold-muted/40 bg-gold/10 text-gold-muted transition-colors duration-300 group-hover:border-gold group-hover:bg-navy group-hover:text-gold">
                    <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold leading-snug text-navy">
                    {card.title}
                  </h3>
                  <span className="mt-3 block h-0.5 w-8 bg-gold" aria-hidden="true" />

                  <p className="mt-4 flex-1 text-sm leading-relaxed">
                    {card.id === 'email' ? (
                      <a
                        href={`mailto:${card.value}`}
                        className="break-all font-medium text-navy underline-offset-4 transition-colors duration-300 hover:text-steel hover:underline"
                      >
                        {card.value}
                      </a>
                    ) : card.id === 'phone' ? (
                      <a
                        href={`tel:+91${card.value}`}
                        className="font-medium text-navy underline-offset-4 transition-colors duration-300 hover:text-steel hover:underline"
                      >
                        {card.value}
                      </a>
                    ) : (
                      <span className="text-steel">{card.value}</span>
                    )}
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

function ContactLocation() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow={contactLocation.eyebrow}
            title={contactLocation.title}
          />

          <Reveal delay={0.16}>
            <div className="mt-8 border-l-2 border-gold pl-5 sm:pl-6">
              <p className="text-base leading-relaxed text-steel/85 sm:text-lg">
                {contactLocation.description}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-7 rounded-sm border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold-muted/40 bg-gold/10 text-gold-muted">
                  <MapPin size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                    {contactLocation.locationLabel}
                  </p>
                  <p className="mt-2.5 text-sm font-semibold text-navy">
                    {contactLocation.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative flex min-h-[300px] flex-col items-center justify-center overflow-hidden rounded-sm border border-slate-200 bg-white p-6 text-center sm:min-h-[380px] sm:p-10">
            <span className="absolute left-0 top-0 h-full w-1 bg-gold" aria-hidden="true" />
            <span
              className="absolute right-0 top-0 h-24 w-24 border-b border-l border-gold/40"
              aria-hidden="true"
            />

            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-muted/50 bg-gold/10 text-gold-muted">
              <MapPin size={28} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel">
              {contactLocation.locationLabel}
            </p>
            <p className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              {contactLocation.location}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              Contact our team by phone or email for detailed location information.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="tel:+919763603638"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors duration-300 hover:text-gold-muted"
              >
                <Phone size={16} className="text-gold-muted" aria-hidden="true" />
                9763603638
              </a>
              <a
                href="mailto:sales@khizarfittings.com"
                className="inline-flex items-center gap-2 break-all text-sm font-semibold text-navy transition-colors duration-300 hover:text-gold-muted"
              >
                <Mail size={16} className="text-gold-muted" aria-hidden="true" />
                sales@khizarfittings.com
              </a>
            </div>

            <Link to="/quote" className="btn btn-dark mt-7">
              Request a Quote
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ContactCTA() {
  return <CTA id="contact-cta" title={contactCta.title} subtitle={contactCta.description} />
}