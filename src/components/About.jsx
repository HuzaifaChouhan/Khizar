import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import aboutImage from '../assets/images/about-workshop.jpg'

export default function About() {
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
