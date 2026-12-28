import { useEffect, useRef } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight, Check, X } from 'lucide-react'

function DetailList({ title, items }) {
  if (!items?.length) return null

  return (
    <section>
      <h3 className="font-display text-base font-bold text-navy sm:text-lg">{title}</h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
            <Check size={16} className="mt-0.5 shrink-0 text-gold-muted" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  )
}

/**
 * Job details dialog. Shows only the details supplied in the local job data.
 * Apply Now is enabled only when the job has an approved application link.
 */
export default function JobDetailsModal({ job, onClose }) {
  const closeButtonRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!job) return

    const previouslyFocused = document.activeElement
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [job, onClose])

  const meta = [
    { label: 'Department', value: job?.department },
    { label: 'Location', value: job?.location },
    { label: 'Employment Type', value: job?.employmentType },
    { label: 'Experience', value: job?.experience },
  ].filter((item) => item.value)

  return (
    <AnimatePresence>
      {job && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6">
          <m.button
            type="button"
            aria-label="Close job details"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Job details: ${job.title}`}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-sm border border-white/10 bg-white shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-navy px-5 py-4 text-white sm:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Career Opportunity
                </p>
                <h2 className="mt-1 font-display text-lg font-bold leading-snug sm:text-xl">
                  {job.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close job details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/20 text-white transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-7 overflow-y-auto bg-white p-5 sm:p-6">
              {meta.length > 0 && (
                <dl className="grid gap-3 sm:grid-cols-2">
                  {meta.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-sm border border-slate-200 bg-mist px-4 py-3"
                    >
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-steel">
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-display text-sm font-bold text-navy sm:text-base">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {job.description && (
                <section>
                  <h3 className="font-display text-base font-bold text-navy sm:text-lg">
                    Job Description
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {job.description}
                  </p>
                </section>
              )}

              <DetailList title="Responsibilities" items={job.responsibilities} />
              <DetailList title="Required Qualifications" items={job.qualifications} />
              <DetailList title="Skills" items={job.skills} />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 bg-mist px-5 py-4 sm:px-6">
              {job.applyUrl ? (
                <a
                  href={job.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold group"
                >
                  Apply Now
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              ) : (
                <>
                  <p className="text-xs text-steel">
                    Application destination is not configured yet.
                  </p>
                  <button
                    type="button"
                    disabled
                    title="Application destination is not configured yet"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-dashed border-gold-muted/70 bg-gold/10 px-5 py-2.5 text-sm font-semibold text-steel/70"
                  >
                    Apply Now
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  )
}
