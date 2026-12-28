import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import forgingImage from '../assets/images/infrastructure/forging.jpg'
import machineryImage from '../assets/images/infrastructure/machinery.jpg'
import componentsImage from '../assets/images/infrastructure/components.jpg'
import hallImage from '../assets/images/infrastructure/hall.jpg'

const GALLERY = [
  {
    id: 'forging',
    src: forgingImage,
    alt: 'Hot steel billet being forged under a press with flying sparks',
    label: 'Steel Forging',
    className: 'md:col-span-7 md:row-span-2',
    minHeight: 'min-h-[280px] sm:min-h-[340px] md:min-h-0',
  },
  {
    id: 'machinery',
    src: machineryImage,
    alt: 'Precision CNC machining center cutting a steel component',
    label: 'Industrial Machinery',
    className: 'md:col-span-5',
    minHeight: 'min-h-[220px] md:min-h-0',
  },
  {
    id: 'components',
    src: componentsImage,
    alt: 'Finished stainless steel flanges and pipe fittings arranged on a rack',
    label: 'Industrial Components',
    className: 'md:col-span-5',
    minHeight: 'min-h-[220px] md:min-h-0',
  },
  {
    id: 'hall',
    src: hallImage,
    alt: 'Wide manufacturing hall with heavy machinery and an overhead crane',
    label: 'Manufacturing Environment',
    className: 'md:col-span-12 lg:col-span-8',
    minHeight: 'min-h-[220px] md:min-h-0',
  },
]

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Infrastructure"
            title="Our Industrial Infrastructure"
            subtitle="Explore the machinery, manufacturing environment, and industrial components associated with precision engineering."
          />

          <Reveal delay={0.2} className="shrink-0">
            <Link to="/infrastructure" className="btn btn-dark group">
              Explore Infrastructure
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="text-gold transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:auto-rows-[235px] md:grid-cols-12 lg:mt-16">
          {GALLERY.map((tile, index) => (
            <Reveal key={tile.id} delay={index * 0.08} className={`h-full ${tile.className}`}>
              <figure
                className={`group relative h-full overflow-hidden rounded-sm bg-navy ${tile.minHeight}`}
              >
                <img
                  src={tile.src}
                  alt={tile.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/10 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="absolute bottom-0 left-0 flex items-center gap-2.5 p-5 sm:p-6">
                  <span className="h-0.5 w-5 bg-gold" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                    {tile.label}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}

          <Reveal delay={0.32} className="h-full md:col-span-12 lg:col-span-4">
            <div className="relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-sm bg-navy p-6 text-white md:p-8">
              <span
                className="absolute right-0 top-0 h-24 w-24 border-b border-l border-gold/40"
                aria-hidden="true"
              />
              <div>
                <span className="block h-0.5 w-10 bg-gold" aria-hidden="true" />
                <p className="mt-4 font-display text-xl font-bold leading-snug md:text-2xl">
                  From raw steel to finished component.
                </p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                A closer look at the machinery, processes and components behind precision
                engineering.
              </p>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-slate-500">
          Images are representative of industrial manufacturing environments.
        </p>
      </div>
    </section>
  )
}
