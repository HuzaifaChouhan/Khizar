import { Factory } from 'lucide-react'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'

const getApplicationItems = (applications) => {
  if (Array.isArray(applications)) {
    return applications.map((item) => String(item ?? '').trim()).filter(Boolean)
  }
  const text = String(applications ?? '').trim()
  return text ? [text] : []
}

export default function ProductApplications({ product }) {
  const items = getApplicationItems(product.applications)
  if (!items.length) return null

  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading align="left" eyebrow="Applications" title="Product Applications" />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal key={`${item}-${index}`} delay={index * 0.06} className="h-full">
              <article className="flex h-full items-start gap-4 rounded-sm border border-slate-200 bg-mist/60 p-5 transition-colors duration-300 hover:border-gold/60 hover:bg-white motion-reduce:transition-none">
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-gold/50 bg-gold/10 text-gold-muted"
                  aria-hidden="true"
                >
                  <Factory size={19} />
                </span>
                <p className="text-sm leading-relaxed text-navy">{item}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
