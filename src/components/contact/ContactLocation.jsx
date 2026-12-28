import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { contactLocation } from '../../data/contactData.js'

export default function ContactLocation() {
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
