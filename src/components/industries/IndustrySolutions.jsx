import { Link } from 'react-router-dom'
import { ArrowRight, Flame, Gauge, Layers, Package, Wrench } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { industrySolutions } from '../../data/industriesData.js'

const ICONS = {
  flame: Flame,
  layers: Layers,
  wrench: Wrench,
  gauge: Gauge,
  package: Package,
}

const SPANS = ['lg:col-span-3', 'lg:col-span-3', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-2']

export default function IndustrySolutions() {
  return (
    <section className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow={industrySolutions.eyebrow}
          title={industrySolutions.title}
          subtitle={industrySolutions.subtitle}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-6">
          {industrySolutions.items.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Layers

            return (
              <Reveal
                key={item.id}
                delay={index * 0.06}
                className={`${SPANS[index % SPANS.length]} h-full`}
              >
                <article className="group flex h-full flex-col rounded-sm border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)] sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-gold/40 bg-gold/15 text-navy">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.24em] text-steel/45">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-steel/80">{item.description}</p>

                  <div className="mt-auto pt-5">
                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-steel">
                        Relevant Product Categories
                      </p>
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {item.products.map((product) => (
                          <li key={product.label}>
                            <Link
                              to={product.to}
                              className="inline-flex items-center rounded-md border border-slate-200 bg-mist px-2.5 py-1.5 text-xs font-medium text-navy transition-colors duration-300 hover:border-gold hover:bg-gold/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
                            >
                              {product.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex justify-center lg:mt-12">
            <Link to="/products" className="btn btn-dark group">
              Explore Our Products
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="text-gold transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <SectionNote theme="light">{industrySolutions.note}</SectionNote>
      </div>
    </section>
  )
}
