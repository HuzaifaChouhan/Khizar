import PlaceholderText from '../PlaceholderText.jsx'
import Reveal from '../Reveal.jsx'
import SectionHeading from '../SectionHeading.jsx'
import SectionNote from '../SectionNote.jsx'
import { specialDetails } from '../../data/specialData.js'

const getDetailFields = (item) =>
  [
    { label: 'Additional Information', value: item.additionalInformation },
    { label: 'Related Information', value: item.relatedInformation },
  ].filter((field) => field.value)

export default function SpecialDetails() {
  const items = specialDetails.items.filter(
    (item) => item.category || item.name || item.description || getDetailFields(item).length > 0,
  )

  if (!items.length) return null

  return (
    <section className="bg-white py-20 md:py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={specialDetails.eyebrow} title={specialDetails.title} />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16">
          {items.map((item, index) => {
            const fields = getDetailFields(item)

            return (
              <Reveal key={item.id} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-sm border border-slate-200 bg-white p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-steel">
                      Detail {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                  </div>

                  {item.category && (
                    <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                      Special Category
                    </p>
                  )}
                  {item.category && (
                    <p className="mt-2">
                      <PlaceholderText size="body" className="px-2.5 py-1">
                        {item.category}
                      </PlaceholderText>
                    </p>
                  )}

                  {item.name && (
                    <h3 className="mt-5">
                      <PlaceholderText size="title" className="px-2.5 py-1">
                        {item.name}
                      </PlaceholderText>
                    </h3>
                  )}

                  {item.description && (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      <PlaceholderText size="body">{item.description}</PlaceholderText>
                    </p>
                  )}

                  {fields.length > 0 && (
                    <dl className="mt-6 space-y-5 border-t border-slate-200 pt-6">
                      {fields.map((field) => (
                        <div key={field.label}>
                          <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
                            {field.label}
                          </dt>
                          <dd className="mt-2">
                            <PlaceholderText size="body" className="px-2.5 py-1">
                              {field.value}
                            </PlaceholderText>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>

        <SectionNote theme="light">
          Detail entries are editable placeholders. Empty fields are hidden until content is added.
        </SectionNote>
      </div>
    </section>
  )
}
