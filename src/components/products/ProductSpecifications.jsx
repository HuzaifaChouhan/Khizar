import { Link } from 'react-router-dom'
import { ArrowRight, FileText } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'

export default function ProductSpecifications({ product }) {
  return (
    <section id="specifications" className="scroll-mt-24 bg-mist py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Specifications" title="Technical Specifications" />

        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-col gap-5 rounded-sm border border-slate-200 bg-white p-6 shadow-[0_24px_50px_-32px_rgba(11,22,40,0.3)] sm:flex-row sm:items-start sm:gap-6 sm:p-8">
            <span
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border border-gold/50 bg-gold/10 text-gold-muted"
              aria-hidden="true"
            >
              <FileText size={22} strokeWidth={1.75} />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-navy">
                Specifications Confirmed on Enquiry
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-steel sm:text-base">
                Material grades, dimensions, pressure ratings, surface finish, and other
                technical details for {product.name} are confirmed against the applicable
                drawing, specification, or purchase requirement. Share your requirement with
                our team to confirm the details for your order.
              </p>
              <Link
                to={`/quote?product=${encodeURIComponent(product.slug)}`}
                className="btn btn-gold group mt-6"
              >
                Request a Quote
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
