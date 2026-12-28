import { ArrowRight, Briefcase, Clock, MapPin } from 'lucide-react'

function MetaItem({ icon: Icon, children }) {
  if (!children) return null

  return (
    <li className="inline-flex items-center gap-1.5 text-xs text-steel">
      <Icon size={14} className="shrink-0 text-gold-muted" aria-hidden="true" />
      {children}
    </li>
  )
}

/**
 * Job listing card. The Apply Now button appears only when the job has an
 * approved application destination (applyUrl). View Details opens the modal.
 */
export default function JobCard({ job, onView }) {
  const details = [job.department, job.location, job.experience].filter(Boolean)

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.35)] sm:p-6">
      <span
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="font-display text-lg font-bold leading-snug text-navy sm:text-xl">
          {job.title}
        </h3>
        {job.employmentType && (
          <span className="inline-flex shrink-0 rounded-sm border border-gold-muted/70 bg-gold/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-steel">
            {job.employmentType}
          </span>
        )}
      </div>

      {details.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
          <MetaItem icon={Briefcase}>{job.department}</MetaItem>
          <MetaItem icon={MapPin}>{job.location}</MetaItem>
          <MetaItem icon={Clock}>{job.experience}</MetaItem>
        </ul>
      )}

      {job.description && (
        <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
          {job.description}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2.5">
        {onView && (
          <button
            type="button"
            onClick={() => onView(job)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy transition-colors duration-300 hover:border-gold hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-muted"
          >
            View Details
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        )}

        {job.applyUrl && (
          <a
            href={job.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-navy-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Apply Now
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}
