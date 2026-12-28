import { Link } from 'react-router-dom'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { applications } from '../../data/industriesData.js'

const chipClass =
  'inline-flex items-center rounded-md border border-slate-200 bg-mist px-2.5 py-1.5 text-xs font-medium text-navy transition-colors duration-300'

export default function Applications() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={applications.eyebrow}
          title={applications.title}
          subtitle={applications.subtitle}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 xl:grid-cols-4">
          {applications.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05} className="h-full">
              <article className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_22px_40px_-24px_rgba(11,22,40,0.35)]">
                <div className="flex items-center gap-3">
                  <span className="font-display text-2xl font-extrabold leading-none text-gold-muted/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                </div>

                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel/80">{item.description}</p>

                <div className="mt-auto pt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-steel">
                    Relevant Product Categories
                  </p>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {item.products.map((product) => (
                      <li key={product.label}>
                        {product.to ? (
                          <Link
                            to={product.to}
                            className={`${chipClass} hover:border-gold hover:bg-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted`}
                          >
                            {product.label}
                          </Link>
                        ) : (
                          <span className={chipClass}>{product.label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <SectionNote theme="light">{applications.note}</SectionNote>
      </div>
    </section>
  )
}
