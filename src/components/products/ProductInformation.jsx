import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'

export default function ProductInformation({ product }) {
  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading
          align="left"
          eyebrow="Product Information"
          title="Additional Product Information"
        />
        <Reveal delay={0.14}>
          <div className="relative mt-10 min-h-[210px] overflow-hidden rounded-sm bg-navy p-8 text-white sm:p-10 lg:p-14">
            <span className="absolute left-0 top-0 h-full w-1 bg-gold" aria-hidden="true" />
            <span
              className="absolute right-0 top-0 h-24 w-24 border-b border-l border-gold/40"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full border border-white/5"
              aria-hidden="true"
            />
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
              <span className="h-px w-6 bg-gold-muted" aria-hidden="true" />
              {product.name}
            </p>
            <p className="mt-5 max-w-4xl text-base leading-relaxed text-white/85 sm:text-lg">
              {product.additionalInformation}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
