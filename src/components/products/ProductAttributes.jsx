import { Layers, Ruler } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'

export default function ProductAttributes({ product }) {
  const fields = [
    product.material && { label: 'Material Details', value: product.material, icon: Layers },
    product.dimensions && {
      label: 'Dimensions & Sizes',
      value: product.dimensions,
      icon: Ruler,
    },
  ].filter(Boolean)

  if (fields.length === 0) return null

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24 lg:py-28">
      <div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/3 hidden h-80 w-80 border border-gold/15 lg:block"
        aria-hidden="true"
      />

      <div className="container-x relative z-10">
        <SectionHeading
          theme="dark"
          align="left"
          eyebrow="Product Details"
          title="Material & Dimensions"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {fields.map((field, index) => (
            <Reveal key={field.label} delay={index * 0.07} className="h-full">
              <article className="flex h-full flex-col rounded-sm border border-white/10 bg-white/5 p-6 transition-colors duration-300 hover:border-gold/40 motion-reduce:transition-none sm:p-7">
                <span
                  className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-gold/50 bg-gold/15 text-gold"
                  aria-hidden="true"
                >
                  <field.icon size={21} />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white">
                  {field.label}
                </h3>
                <span className="mt-3 block h-0.5 w-8 bg-gold" aria-hidden="true" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/85">
                  {field.value}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
