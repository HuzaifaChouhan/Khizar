import { BadgeCheck, ClipboardCheck, FileCheck, PackageCheck, ScrollText } from 'lucide-react'

const ICONS = {
  badge: BadgeCheck,
  certificate: FileCheck,
  material: ScrollText,
  inspection: ClipboardCheck,
  dispatch: PackageCheck,
}

export default function QualityComplianceCard({ item }) {
  const Icon = ICONS[item.icon] ?? BadgeCheck

  return (
    <article className="group relative flex h-full flex-col rounded-sm border border-slate-200 bg-mist p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_45px_-22px_rgba(11,22,40,0.3)] sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold-muted/70 bg-white text-navy transition-colors duration-500 group-hover:border-gold group-hover:bg-gold"
        >
          <Icon size={21} strokeWidth={1.75} />
        </span>
      </div>

      <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy">
        {item.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
        {item.description}
      </p>

      <span
        className="mt-6 block h-0.5 w-8 bg-gold transition-all duration-500 group-hover:w-16"
        aria-hidden="true"
      />
    </article>
  )
}
