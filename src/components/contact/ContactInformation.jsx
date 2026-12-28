import { Mail, MapPin, Phone } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import { contactInfo } from '../../data/contactData.js'

const ICONS = {
  address: MapPin,
  phone: Phone,
  email: Mail,
}

export default function ContactInformation() {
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
            const Icon = ICONS[card.id] ?? MapPin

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
