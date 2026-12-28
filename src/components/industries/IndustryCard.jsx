import { useId, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export default function IndustryCard({ item, index }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)]">
      <span
        className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="relative aspect-[16/10] overflow-hidden bg-mist">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
        decoding="async"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-ink/60 via-ink/5 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-sm bg-ink/75 px-2.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-gold backdrop-blur-sm">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold leading-snug text-navy">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-steel/80">{item.description}</p>

        <ul
          aria-label={`Application areas for ${item.title}`}
          className="mt-4 flex flex-wrap gap-2"
        >
          {item.applications.map((application) => (
            <li
              key={application.title}
              className="rounded-full border border-slate-200 bg-mist/70 px-2.5 py-1 text-[11px] font-medium text-steel"
            >
              {application.title}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => setOpen((isOpen) => !isOpen)}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={`${open ? 'Hide' : 'View'} applications for ${item.title}`}
            className="flex w-full items-center justify-between gap-3 border-t border-slate-200 pb-2 pt-4 text-left text-sm font-semibold text-navy transition-colors duration-300 hover:text-gold-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
          >
            {open ? 'Hide Applications' : 'View Applications'}
            <ChevronDown
              size={17}
              aria-hidden="true"
              className={`shrink-0 text-gold-muted transition-transform duration-300 ${
                open ? 'rotate-180' : ''
              }`}
            />
          </button>

          <div
            id={panelId}
            aria-hidden={!open}
            inert={!open}
            className={`grid transition-[grid-template-rows] duration-300 ease-out ${
              open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
            }`}
          >
            <div className="overflow-hidden">
              <ul
                className={`mt-4 space-y-3 border-t border-slate-200 pt-4 transition-opacity duration-300 ${
                  open ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {item.applications.map((application) => (
                  <li key={application.title} className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gold/25 text-navy"
                      aria-hidden="true"
                    >
                      <Check size={11} strokeWidth={3} />
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold leading-snug text-navy">
                        {application.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-steel/75">
                        {application.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
