import { Mail, MapPin, Phone } from 'lucide-react'
import CTA from '../components/CTA.jsx'
import PageHero from '../components/PageHero.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ContactEnquiryForm from '../components/contact/ContactEnquiryForm.jsx'
import { contactCta, contactHero, contactInfo, contactLocation } from '../data/contactData.js'
import { addresses } from '../data/addresses.js'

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
  office: MapPin,
  factory: MapPin,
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

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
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
                      card.value.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="mb-1 block break-all font-medium text-navy underline-offset-4 transition-colors duration-300 hover:text-steel hover:underline"
                        >
                          {email}
                        </a>
                      ))
                    ) : card.id === 'phone' ? (
                      <a
                        href={`tel:${card.value.replace(/\s/g, '')}`}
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
      <div className="container-x">
        <SectionHeading eyebrow={contactLocation.eyebrow} title={contactLocation.title} />

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
          {addresses.map((address) => {
            const query = encodeURIComponent(address.lines)

            return (
              <article
                key={address.id}
                className="flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-white"
              >
                <iframe
                  title={`Map showing the ${address.label.toLowerCase()} address`}
                  src={`https://www.google.com/maps?q=${query}&output=embed`}
                  className="h-[320px] w-full border-0 sm:h-[380px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="flex flex-1 flex-col items-start border-t-2 border-gold p-5 sm:p-6">
                  <h3 className="font-display text-lg font-bold text-navy">{address.label}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-steel">{address.lines}</p>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark mt-5"
                  >
                    Get Directions
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ContactCTA() {
  return <CTA id="contact-cta" title={contactCta.title} subtitle={contactCta.description} />
}