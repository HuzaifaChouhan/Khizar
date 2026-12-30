import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Factory, FileCheck, Info, Layers, ShieldCheck, Truck, Users } from 'lucide-react'
import CTA from '../components/CTA.jsx'
import PageLayout from '../components/PageLayout.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { industries } from '../data/industries.js'
import { homepageFeaturedProducts } from '../data/productsData.js'
import heroImage from '../assets/images/hero-welding.jpg'
import aboutImage from '../assets/images/about-workshop.jpg'
import forgingImage from '../assets/images/infrastructure/forging.jpg'
import machineryImage from '../assets/images/infrastructure/machinery.jpg'
import componentsImage from '../assets/images/infrastructure/components.jpg'
import hallImage from '../assets/images/infrastructure/hall.jpg'

export default function Home() {
  return (
    <PageLayout>
      <HeroSection />
      <AboutSection />
      <ProductsSection />
      <IndustriesSection />
      <WhyChooseUsSection />
      <InfrastructureSection />
      <CTA />
    </PageLayout>
  )
}

// Page sections, in the order they appear above.

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.25 },
  },
}

const headingStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14 },
  },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-svh w-full items-center overflow-hidden bg-ink text-white"
    >
      {/* Cinematic background with a slow, subtle zoom */}
      <m.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: 'easeOut' }}
      >
        <img
          src={heroImage}
          alt="Industrial welder working on a steel beam with bright sparks in a dark fabrication workshop"
          className="h-full w-full object-cover object-[68%_center]"
          fetchPriority="high"
        />
      </m.div>

      {/* Dark cinematic overlays for text readability */}
      <div className="absolute inset-0 bg-ink/55" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-linear-to-r from-ink/90 via-ink/40 to-ink/20"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-ink/70"
        aria-hidden="true"
      />

      <m.div
        className="container-x relative z-10 flex flex-col items-center pb-28 pt-28 text-center sm:pb-36 sm:pt-36"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <m.p
          variants={item}
          className="flex flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-3 sm:gap-y-1 sm:text-xs md:text-sm md:tracking-[0.28em]"
        >
          <span className="hidden h-px w-8 bg-gold/70 sm:block" aria-hidden="true" />
          <span>Manufactured With Precision.</span>
          <span className="hidden sm:inline" aria-hidden="true">
            •
          </span>
          <span>Delivered With Trust.</span>
          <span className="hidden h-px w-8 bg-gold/70 sm:block" aria-hidden="true" />
        </m.p>

        <m.h1
          variants={headingStagger}
          className="mt-6 font-display text-[2.05rem] font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-[4.5rem]"
        >
          <m.span variants={item} className="block">
            IBR-Approved Piping Components
          </m.span>{' '}
          <m.span variants={item} className="mt-1 block">
            Manufacturer <span className="text-gold">&amp;</span> Supplier
          </m.span>
        </m.h1>

        <m.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg md:text-xl"
        >
          Khizar Forge and Fittings is an IBR-approved manufacturer and trusted supplier of
          high-precision piping components, based in Vasai, Mumbai, India.
        </m.p>

        <m.div
          variants={item}
          className="mt-9 flex w-full flex-col items-stretch justify-center gap-3.5 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
        >
          <m.a
            href="#products"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn btn-gold group w-full sm:w-auto"
          >
            Explore Products
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </m.a>

          <m.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
            <Link to="/quote" className="btn btn-outline-light w-full">
              Request a Quote
            </Link>
          </m.div>
        </m.div>
      </m.div>

      {/* Scroll indicator */}
      <m.a
        href="#about"
        aria-label="Scroll to company introduction"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/60 transition-colors duration-300 hover:text-gold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-white/40 p-1.5">
          <m.span
            className="h-1.5 w-1.5 rounded-full bg-gold"
            animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </m.a>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" className="bg-mist py-20 md:py-28 lg:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Text column */}
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-steel sm:text-xs">
              <span className="h-px w-8 bg-gold-muted" aria-hidden="true" />
              Who We Are
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]">
              Built on Precision.
              <br />
              Driven by Excellence.
            </h2>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-steel/80 sm:text-lg">
              Khizar Forge and Fittings is an IBR-approved manufacturer and trusted supplier of
              high-precision piping components. Our strength is manufacturing under Indian Boiler
              Regulations (IBR), where quality, safety and compliance are mandatory.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <Link to="/about" className="btn btn-dark group mt-8">
              Explore About Us
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="text-gold transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </Reveal>
        </div>

        {/* Image column with a subtle gold frame */}
        <Reveal delay={0.15} className="relative">
          <div
            className="absolute -bottom-5 -right-5 hidden h-full w-full border border-gold-muted/70 sm:block"
            aria-hidden="true"
          />
          <div
            className="absolute -left-4 -top-4 hidden h-20 w-20 border-l-2 border-t-2 border-gold sm:block"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-sm bg-navy shadow-[0_28px_60px_-24px_rgba(11,22,40,0.55)]">
            <img
              src={aboutImage}
              alt="Steel forging press in operation with sparks inside a manufacturing workshop"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>

          <div className="absolute -bottom-5 left-5 hidden items-center gap-3 rounded-sm bg-navy px-5 py-3.5 shadow-xl sm:flex">
            <span className="h-8 w-1 bg-gold" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              IBR Approved • Vasai, Mumbai, India
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ProductsSection() {
  return (
    <section id="products" className="bg-white py-20 md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Products"
          title="Precision-Engineered Products"
          subtitle="Explore our range of industrial forge and fitting solutions."
        />

        <div className="mt-12 grid gap-6 sm:auto-rows-fr sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {homepageFeaturedProducts.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.4)]">
                <span
                  className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />

                <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                  <img
                    src={product.image}
                    alt={product.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <span
                    aria-hidden="true"
                    className="text-[11px] font-semibold tracking-[0.22em] text-slate-500"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">{product.name}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>

                  <Link
                    to={`/products/${product.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy transition-colors duration-300 hover:text-steel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-muted"
                    aria-label={`View details for ${product.name}`}
                  >
                    View Details
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold-muted"
                    />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex justify-center lg:mt-14">
            <Link
              to="/products"
              className="btn btn-dark group uppercase tracking-[0.14em]"
            >
              View All Products
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="text-gold transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function IndustriesSection() {
  return (
    <section id="industries" className="relative overflow-hidden bg-ink py-20 text-white md:py-28 lg:py-32">
      <div className="container-x">
        <SectionHeading
          theme="dark"
          align="left"
          eyebrow="Sectors We Support"
          title="Industries We Support"
          subtitle="Precision-engineered components that support demanding applications across key industrial sectors."
        />

        <div className="mt-12 grid auto-rows-[190px] grid-cols-1 gap-4 sm:auto-rows-[215px] sm:grid-cols-2 lg:mt-16 lg:auto-rows-[235px] lg:grid-cols-4">
          {industries.map((industry, index) => (
            <Reveal
              key={industry.id}
              delay={index * 0.07}
              className={`h-full ${industry.featured ? 'sm:col-span-2 lg:row-span-2' : ''}`}
            >
              <div className="group relative h-full overflow-hidden rounded-sm border border-white/10">
                <img
                  src={industry.image}
                  alt={industry.imageAlt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 bg-linear-to-t from-ink via-ink/35 to-ink/5 transition-opacity duration-500 group-hover:opacity-85"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <span
                      aria-hidden="true"
                      className="text-[11px] font-semibold tracking-[0.22em] text-gold"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3
                      className={`mt-1.5 font-display font-bold leading-tight text-white ${
                        industry.featured ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
                      }`}
                    >
                      {industry.title}
                    </h3>
                    <span
                      className="mt-3 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-16"
                      aria-hidden="true"
                    />
                  </div>

                  <span
                    className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white opacity-0 transition-all duration-300 group-hover:border-gold group-hover:text-gold group-hover:opacity-100"
                    aria-hidden="true"
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-white/60">
          <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          Industry categories are shown for illustration. They do not represent confirmed clients,
          contracts or partnerships.
        </p>
      </div>
    </section>
  )
}

// Official company claims only.
const FEATURES = [
  {
    title: 'IBR Certified Manufacturing',
    description: 'Approved for boiler and pressure applications.',
    icon: ShieldCheck,
  },
  {
    title: 'In-House Production',
    description: 'Better quality and better price.',
    icon: Factory,
  },
  {
    title: 'Complete Range',
    description: 'Manufacturing and supply in one place.',
    icon: Layers,
  },
  {
    title: 'TC / MTC With Every Dispatch',
    description: 'Test Certificates and Material Test Certificates with every dispatch.',
    icon: FileCheck,
  },
  {
    title: 'Export-Grade Packing',
    description: 'Export-grade packing and on-time delivery.',
    icon: Truck,
  },
  {
    title: 'Trusted By Industry',
    description: 'Trusted by boiler manufacturers, EPC and industrial buyers.',
    icon: Users,
  },
]

function WhyChooseUsSection() {
  return (
    <section id="quality" className="relative overflow-hidden bg-navy py-20 text-white md:py-28 lg:py-32">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            theme="dark"
            align="left"
            eyebrow="Why Khizar"
            title="Why Khizar Is Different"
          />
          <Reveal delay={0.16} className="max-w-md">
            <p className="text-base leading-relaxed text-muted">
              From a single fitting to a full boiler package, Khizar Forge and Fittings delivers
              quality you can install with confidence.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon

            return (
              <Reveal key={feature.title} delay={index * 0.08}>
                <div className="group border-t border-white/10 pt-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-gold/40 bg-gold/10 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                    <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted md:text-[15px]">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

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

function InfrastructureSection() {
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