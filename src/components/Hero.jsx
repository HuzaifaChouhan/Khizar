import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import heroImage from '../assets/images/hero-welding.jpg'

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

export default function Hero() {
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
